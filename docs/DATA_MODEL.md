# DÖRTLÜ MAFYA — Veritabanı Sözleşmesi (DATA_MODEL)

> **Belge Durumu:** FAZ 0 (Yazılı Şema Taslağı — Bu fazda SQL migration dosyası OLUŞTURULMAZ)  
> **Hedef Veritabanı:** Supabase PostgreSQL (`public` şeması)  
> **İlişkili Belgeler:** `PRD.md` · `ARCHITECTURE.md` · `PHASES.md` · `AGENT_RULES.md`

---

## 1. Temel Veritabanı İlkeleri

1. **Tek Hakikat Kaynağı (Puan Defteri):** Kullanıcı puanları doğrudan güncellenmez. Her kazanım ve düşüm `point_transactions` tablosuna **değiştirilemez (append-only)** satır olarak eklenir.
2. **Ortak Etkileşim Tabloları:** Ayrı modüller için onlarca beğeni/yorum tablosu açılmaz. Ortak `reactions`, `comments` ve `activity_logs` tabloları `target_type` + `target_id` deseniyle kullanılır.
3. **Gizli Yazar İzolasyonu:** `confessions` tablosu `author_id` kolonu **İÇERMEZ**. Yazar bilgisi ayrı `confession_authors` tablosunda tutulur ve RLS ile istemciye kapalıdır.
4. **Kırmızı Çizgi (Soft-Hide):** `court_cases`, `confessions` ve `memes` tablolarında `subject_id`, `is_hidden`, `hidden_at`, `hidden_by` kolonları standarttır.
5. **RLS Her Tabloda Zorunludur:** Tüm tablolarda `ENABLE ROW LEVEL SECURITY` açık olur; varsayılan politika **kapalı (deny-all)** mantığındadır.
6. **Zaman Damgaları:** Tüm tarih/saat kolonları `timestamptz` (`UTC`) olarak saklanır; günlük puan tavanı hesaplanırken `Europe/Istanbul` saat dilimine dönüştürülür.

---

## 2. Varlık-İlişki Özeti (ER Diyagramı)

```mermaid
erDiagram
    profiles ||--o{ point_transactions : "earns/spends"
    seasons ||--o{ point_transactions : "scopes"
    profiles ||--o{ wheel_spins : "spins"
    wheel_tasks ||--o{ wheel_spins : "selected"
    profiles ||--o{ bets : "creates"
    bets ||--o{ bet_entries : "has"
    bets ||--o{ bet_votes : "settled_by"
    confessions ||--|| confession_authors : "secret_author"
    confessions ||--o{ confession_guesses : "guessed"
    profiles ||--o{ court_cases : "accuses/subject"
    profiles ||--o{ memes : "uploads/subject"
    games ||--o{ game_sessions : "plays"
    profiles ||--o{ secret_missions : "assigned"
    polls ||--o{ poll_options : "contains"
    polls ||--o{ poll_votes : "receives"
    events ||--o{ event_rsvps : "tracks"
```

---

## 3. Çekirdek Tablolar ve Kolon Sözleşmesi

### 3.1 Kulüp, Üyeler, Duyurular ve Sezonlar

#### `profiles`
4 yetkili kulüp üyesinin profil bilgileri (Auth `auth.users.id` ile 1-1).
- `id` `uuid` **PK**, FK → `auth.users(id)` ON DELETE CASCADE
- `member_slug` `text` **UNIQUE NOT NULL** (`CHECK (member_slug IN ('mert', 'emirhan', 'mustafa', 'hamza'))`)
- `display_name` `text` NOT NULL
- `nickname` `text` NULL
- `avatar_url` `text` NULL
- `accent_color` `text` NOT NULL (Hex kodu, `src/lib/constants/members.ts` ile birebir aynı)
- `role` `text` NOT NULL DEFAULT `'member'` (`CHECK (role IN ('owner', 'member'))`)
- `bio` `text` NULL
- `active_title` `text` NULL
- `last_seen_at` `timestamptz` NOT NULL DEFAULT `now()`
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`
- `updated_at` `timestamptz` NOT NULL DEFAULT `now()`

#### `allowed_members` (Beyaz Liste Kilidi)
Sadece bu listedeki e-postalar sisteme kabul edilir (maks. 4 aktif kayıt).
- `email` `text` **PK** (`CHECK (email = lower(email))`)
- `member_slug` `text` **UNIQUE NOT NULL** (`CHECK (member_slug IN ('mert', 'emirhan', 'mustafa', 'hamza'))`)
- `display_name` `text` NOT NULL
- `accent_color` `text` NOT NULL
- `role` `text` NOT NULL DEFAULT `'member'` (`CHECK (role IN ('owner', 'member'))`)
- `is_claimed` `boolean` NOT NULL DEFAULT `false`
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`

#### `club_announcements`
Kulüp içi sabitlenebilir duyurular ve etkinlik hatırlatmaları (FAZ 3 çekirdek şema).
- `id` `uuid` **PK**
- `author_id` `uuid` NOT NULL FK → `profiles(id)` ON DELETE CASCADE
- `title` `text` NOT NULL
- `body` `text` NOT NULL
- `event_at` `timestamptz` NULL
- `is_pinned` `boolean` NOT NULL DEFAULT `false`
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`
- `updated_at` `timestamptz` NOT NULL DEFAULT `now()`
- **İndeks:** `(is_pinned DESC, created_at DESC)`

#### `seasons`
Liderlik tablosu dönemleri.
- `id` `uuid` **PK**
- `name` `text` NOT NULL (ör. `Sezon 1`)
- `starts_at` `timestamptz` NOT NULL
- `ends_at` `timestamptz` NOT NULL
- `is_active` `boolean` NOT NULL DEFAULT `false`
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`

---

### 3.2 Merkezi Puan Ekonomisi (Ledger) ve Rozetler

#### `point_transactions`
**Değiştirilemez puan defteri.** `UPDATE` ve `DELETE` RLS/trigger ile kapalıdır.
- `id` `uuid` **PK**
- `user_id` `uuid` NOT NULL FK → `profiles(id)`
- `season_id` `uuid` NOT NULL FK → `seasons(id)`
- `amount` `integer` NOT NULL (`CHECK (amount <> 0)`) — pozitif kazanım, negatif düşüm
- `source_type` `text` NOT NULL (`CHECK` — `wheel`, `bet`, `confession_guess`, `game`, `court`, `secret_mission`, `meme_bonus`, `admin_adjustment`)
- `source_id` `uuid` NULL (ilgili kaydın ID'si)
- `idempotency_key` `text` **UNIQUE NOT NULL** — çift puan engeli
- `reason` `text` NOT NULL
- `created_by` `uuid` NULL FK → `profiles(id)`
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`
- **İndeksler:** `(user_id, created_at DESC)`, `(season_id, user_id)`, `UNIQUE(idempotency_key)`

#### `badges` ve `user_badges`
- `badges`: `id` PK, `code` UNIQUE, `title`, `description`, `icon_name`, `rule_meta` `jsonb`
- `user_badges`: `id` PK, `user_id` FK → `profiles(id)`, `badge_id` FK → `badges(id)`, `earned_at`, `UNIQUE(user_id, badge_id)`

---

### 3.3 Ortak Etkileşim Katmanı

#### `reactions`
- `id` `uuid` **PK**
- `target_type` `text` NOT NULL (`CHECK` — `activity`, `wheel_spin`, `bet`, `confession`, `court_case`, `meme`, `poll`, `event`)
- `target_id` `uuid` NOT NULL
- `user_id` `uuid` NOT NULL FK → `profiles(id)`
- `emoji` `text` NOT NULL
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`
- **Kısıt:** `UNIQUE(target_type, target_id, user_id, emoji)`
- **İndeks:** `(target_type, target_id)`

#### `comments`
- `id` `uuid` **PK**
- `target_type` `text` NOT NULL
- `target_id` `uuid` NOT NULL
- `user_id` `uuid` NOT NULL FK → `profiles(id)`
- `body` `text` NOT NULL (`CHECK (char_length(body) BETWEEN 1 AND 1000)`)
- `is_deleted` `boolean` NOT NULL DEFAULT `false`
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`
- **İndeks:** `(target_type, target_id, created_at ASC)`

#### `activity_logs`
Merkez (Dashboard) canlı akışı ve denetim günlüğü (FAZ 3 çekirdek şema).
- `id` `uuid` **PK**
- `actor_id` `uuid` NULL FK → `profiles(id)` ON DELETE SET NULL (anonim olaylarda `NULL`)
- `module` `text` NOT NULL
- `action_type` `text` NOT NULL
- `summary_text` `text` NOT NULL
- `target_id` `text` NULL
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`
- **İndeksler:** `(created_at DESC)`, `(actor_id, created_at DESC)`

#### `notifications`
- `id` `uuid` **PK**
- `user_id` `uuid` NOT NULL FK → `profiles(id)`
- `title` `text` NOT NULL
- `body` `text` NOT NULL
- `link_url` `text` NULL
- `is_read` `boolean` NOT NULL DEFAULT `false`
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`
- **İndeks:** `(user_id, is_read, created_at DESC)`

---

### 3.4 Modül Tabloları

#### Kader Çarkı: `wheel_tasks` & `wheel_spins`
- `wheel_tasks`: `id` PK, `title`, `description`, `difficulty` (`easy`/`medium`/`hard`), `points`, `is_ai_generated`, `is_active`, `created_by` FK, `created_at`
- `wheel_spins`: `id` PK, `task_id` FK → `wheel_tasks(id)`, `assigned_user_id` FK → `profiles(id)`, `spun_by` FK → `profiles(id)`, `avoid_repeat_last_3` `boolean` DEFAULT `true`, `status` (`pending`/`completed_wait_verify`/`verified`/`skipped`), `verified_by` FK NULL (`CHECK (verified_by IS NULL OR verified_by <> assigned_user_id)`), `verified_at`, `created_at`

#### İddia Masası: `bets`, `bet_entries`, `bet_votes`
- `bets`: `id` PK, `creator_id` FK, `title`, `description`, `stake_points` (`> 0`), `status` (`open`/`locked`/`voting`/`settled`/`cancelled`), `winning_option` (`yes`/`no`/NULL), `closes_at`, `settled_at`, `created_at`
- `bet_entries`: `id` PK, `bet_id` FK, `user_id` FK, `choice` (`yes`/`no`), `stake_points`, `UNIQUE(bet_id, user_id)`
- `bet_votes`: `id` PK, `bet_id` FK, `voter_id` FK, `voted_outcome` (`yes`/`no`/`cancel`), `created_at`, `UNIQUE(bet_id, voter_id)` — **en az 2/3 üye mutabakatı** ile sunucu iddiayı kapatır.

#### İtiraf Odası: `confessions`, `confession_authors`, `confession_guesses`
- `confessions`: `id` PK, `body` (`CHECK (char_length(body) BETWEEN 3 AND 1500)`), `subject_id` FK NULL → `profiles(id)`, `is_revealed` `boolean` DEFAULT `false`, `revealed_author_id` FK NULL (yalnızca açılışta sunucu doldurur), `reveal_at` `timestamptz` NULL, `is_hidden` `boolean` DEFAULT `false`, `hidden_at`, `hidden_by`, `created_at`
- `confession_authors`: **RLS'te istemciye tamamen kapalı!** `confession_id` PK FK → `confessions(id)` ON DELETE CASCADE, `author_id` NOT NULL FK → `profiles(id)`
- `confession_guesses`: `id` PK, `confession_id` FK, `guesser_id` FK, `guessed_user_id` FK, `is_correct` `boolean` NULL (açılışta doldurulur), `created_at`, `UNIQUE(confession_id, guesser_id)` — sunucu kendi itirafına tahmin yapanı reddeder/puanlamaz.

#### Mini Oyun Salonu: `games` & `game_sessions`
- `games`: `id` PK, `game_key` **UNIQUE** (`reflex_math`, `rps_bo3`, `trivia_emoji`), `title`, `description`, `daily_point_cap`, `is_active`, `config` `jsonb`
- `game_sessions`: `id` PK, `game_id` FK → `games(id)`, `user_id` FK → `profiles(id)`, `status` (`started`/`completed`/`flagged`), `score` `integer` DEFAULT `0`, `points_awarded` `integer` DEFAULT `0`, `server_seed` `text` NULL, `telemetry` `jsonb` DEFAULT `'{}'`, `started_at`, `completed_at`
- **İndeks:** `(user_id, game_id, started_at DESC)`

#### Sicil & Mahkeme: `court_cases` & `court_votes`
- `court_cases`: `id` PK, `plaintiff_id` FK, `subject_id` FK NOT NULL (sanık/hakkında içerik açılan üye), `title`, `charge_summary`, `evidence_url` NULL (WebP), `defense_text` NULL, `status` (`open`/`voting`/`closed`), `verdict` (`guilty`/`not_guilty`/`dismissed`/NULL), `penalty_points` `integer` DEFAULT `0`, `is_hidden` `boolean` DEFAULT `false`, `hidden_at`, `hidden_by`, `created_at`
- `court_votes`: `id` PK, `case_id` FK, `voter_id` FK, `vote` (`guilty`/`not_guilty`), `created_at`, `UNIQUE(case_id, voter_id)`

#### Meme & Galeri: `memes`
- `id` `uuid` **PK**
- `uploader_id` `uuid` NOT NULL FK → `profiles(id)`
- `subject_id` `uuid` NULL FK → `profiles(id)` (Kırmızı Çizgi hakkı sahibi)
- `title` `text` NOT NULL
- `storage_path` `text` NOT NULL
- `width` `integer` NULL, `height` `integer` NULL, `file_size_bytes` `integer` NULL (`CHECK (file_size_bytes <= 1048576)`)
- `tags` `text[]` DEFAULT `'{}'`
- `is_hidden` `boolean` NOT NULL DEFAULT `false`
- `hidden_at` `timestamptz` NULL, `hidden_by` `uuid` NULL FK → `profiles(id)`
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`

#### Gizli Görevler: `secret_missions`
- `id` `uuid` **PK**
- `assigned_user_id` `uuid` NOT NULL FK → `profiles(id)` (RLS: yalnızca atanan üye veya admin okuyabilir)
- `title` `text` NOT NULL
- `instructions` `text` NOT NULL
- `reward_points` `integer` NOT NULL
- `status` `text` NOT NULL (`active`/`claimed`/`verified`/`expired`/`failed`)
- `expires_at` `timestamptz` NOT NULL
- `verified_by` `uuid` NULL FK → `profiles(id)`
- `is_ai_generated` `boolean` NOT NULL DEFAULT `false`
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`

#### Anketler & Kararlar: `polls`, `poll_options`, `poll_votes`
- `polls`: `id` PK, `creator_id` FK, `title`, `description`, `allow_multiple` `boolean` DEFAULT `false`, `closes_at`, `is_closed` `boolean` DEFAULT `false`, `created_at`
- `poll_options`: `id` PK, `poll_id` FK, `label`, `sort_order`
- `poll_votes`: `id` PK, `poll_id` FK, `option_id` FK, `user_id` FK, `created_at`, `UNIQUE(poll_id, option_id, user_id)`

#### Kulüp Takvimi & Etkinlikler: `events` & `event_rsvps`
- `events`: `id` PK, `creator_id` FK, `title`, `description`, `location`, `starts_at`, `ends_at`, `event_type` (`meetup`/`tournament`/`online`/`special`), `created_at`
- `event_rsvps`: `id` PK, `event_id` FK, `user_id` FK, `status` (`going`/`maybe`/`not_going`), `updated_at`, `UNIQUE(event_id, user_id)`

#### AI Kullanım Günlüğü: `ai_logs`
- `id` `uuid` **PK**
- `requested_by` `uuid` NULL FK → `profiles(id)`
- `feature` `text` NOT NULL (`wheel_task`, `court_summary`, `trivia_question`, `secret_mission`, `commissar_comment`)
- `model` `text` NOT NULL
- `tokens_used` `integer` NULL
- `status` `text` NOT NULL (`ok`/`error`/`rate_limited`)
- `created_at` `timestamptz` NOT NULL DEFAULT `now()`

---

## 4. RLS (Row Level Security) Politika Prensipleri

| Tablo Grubu | `SELECT` | `INSERT` | `UPDATE` | `DELETE` |
| :--- | :--- | :--- | :--- | :--- |
| `profiles`, `seasons`, `badges` | Yalnızca aktif 4 üye | Sunucu / Admin | Sadece kendi avatar/renk alanı (veya admin) | Kapalı |
| `allowed_members` | Kapalı (sunucu kontrolü) | Admin / Seed | Admin | Admin |
| `point_transactions` | Aktif 4 üye (şeffaf defter) | **Yalnızca sunucu** | **Yasak** | **Yasak** |
| `confessions` | Aktif 4 üye (`is_hidden = false` veya `subject_id = uid`) | Yalnızca sunucu | Yalnızca sunucu (açılış / gizleme) | Kapalı |
| `confession_authors` | **TAMAMEN KAPALI** (yalnızca service role / sunucu) | **Yalnızca sunucu** | **Yasak** | **Yasak** |
| `secret_missions` | `assigned_user_id = auth.uid()` (tamamlanınca herkes) | Yalnızca sunucu | Yalnızca sunucu | Kapalı |
| `court_cases`, `memes` | Aktif 4 üye (`is_hidden = false` veya `subject_id = uid`) | Aktif 4 üye / sunucu | `is_hidden` için `subject_id = uid` (sunucu) | Kapalı (soft-hide) |
| `reactions`, `comments` | Aktif 4 üye | `user_id = auth.uid()` | Kendi yorumu (`user_id = auth.uid()`) | Kendi tepkisi / soft-delete |
| `activity_logs` | Aktif 4 üye | Yalnızca sunucu | Yasak | Yasak |
| `notifications` | `user_id = auth.uid()` | Yalnızca sunucu | `is_read` (`user_id = auth.uid()`) | Kapalı |
| `ai_logs` | Admin / Sunucu | Yalnızca sunucu | Yasak | Yasak |

---

## 5. Depolama (Supabase Storage) Kovaları (Buckets)

- `avatars`: Üye profil fotoğrafları (herkese/kulübe okunabilir, yalnızca kendi klasörüne WebP yükleme).
- `memes`: Meme & Galeri görselleri (yalnızca aktif 4 üye okur/yükler, maks. 1200px / ~350 KB WebP).
- `evidence`: Sicil & Mahkeme delil görselleri (yalnızca aktif 4 üye okur/yükler, WebP).
