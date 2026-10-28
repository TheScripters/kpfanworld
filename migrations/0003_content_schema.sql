-- Migration number: 0003 	 2026-10-28T00:00:00.000Z
-- Content and user schema, mirroring the kpfw EF Core model (DataModels/DataContext.cs).
-- Table and column names match SQL Server so scripts/export-sqlserver.ps1 can copy rows 1:1.
-- Type mapping: int/bit -> INTEGER (bit as 0/1), nvarchar/varchar -> TEXT,
-- datetime2 -> TEXT 'YYYY-MM-DD HH:MM:SS', date -> TEXT 'YYYY-MM-DD', uniqueidentifier -> TEXT.
-- Lookup columns use COLLATE NOCASE to keep SQL Server's case-insensitive matching.
-- Not ported: BouncedEmail and ComplainedEmail (never written by the legacy code).

DROP TABLE IF EXISTS users;

CREATE TABLE "User" (
    Id INTEGER PRIMARY KEY NOT NULL,
    UserName TEXT NOT NULL COLLATE NOCASE,
    UserEmail TEXT NOT NULL COLLATE NOCASE,
    UserPassword TEXT,
    JoinDate TEXT NOT NULL,
    TimeZone TEXT NOT NULL,
    ShowEmail INTEGER NOT NULL DEFAULT 0,
    DisplayName TEXT,
    IPAddress TEXT,
    IsActive INTEGER NOT NULL DEFAULT 0,
    EmailConfirmation TEXT,
    TwoFactor TEXT,
    ExternalLoginProvider TEXT,
    ExternalLoginProviderKey TEXT
);
CREATE UNIQUE INDEX IX_User_UserEmail ON "User" (UserEmail);
CREATE INDEX IX_User_UserName ON "User" (UserName);

CREATE TABLE Role (
    Id INTEGER PRIMARY KEY NOT NULL,
    Name TEXT NOT NULL
);

CREATE TABLE UserRole (
    Id INTEGER PRIMARY KEY NOT NULL,
    UserId INTEGER NOT NULL REFERENCES "User" (Id) ON DELETE CASCADE,
    RoleId INTEGER NOT NULL REFERENCES Role (Id) ON DELETE CASCADE
);
CREATE INDEX IX_UserRole_UserId ON UserRole (UserId);
CREATE INDEX IX_UserRole_RoleId ON UserRole (RoleId);

CREATE TABLE Episode (
    Id INTEGER PRIMARY KEY NOT NULL,
    Number INTEGER NOT NULL,
    Title TEXT NOT NULL,
    UrlLabel TEXT NOT NULL COLLATE NOCASE,
    Description TEXT NOT NULL,
    AirDate TEXT NOT NULL,
    ProductionNumber TEXT,
    Studio TEXT,
    Writer TEXT,
    Director TEXT,
    Producer TEXT,
    ExecutiveProducer TEXT,
    Stars TEXT,
    GuestStars TEXT,
    Recap TEXT,
    Transcript TEXT
);
CREATE INDEX IX_Episode_UrlLabel ON Episode (UrlLabel);

CREATE TABLE Note (
    Id INTEGER PRIMARY KEY NOT NULL,
    EpisodeId INTEGER NOT NULL REFERENCES Episode (Id) ON DELETE CASCADE,
    NoteText TEXT,
    UserId INTEGER NOT NULL REFERENCES "User" (Id) ON DELETE CASCADE,
    DateSubmitted TEXT NOT NULL,
    IsActive INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IX_Note_EpisodeId ON Note (EpisodeId);
CREATE INDEX IX_Note_UserId ON Note (UserId);

CREATE TABLE Quote (
    Id INTEGER PRIMARY KEY NOT NULL,
    EpisodeId INTEGER NOT NULL REFERENCES Episode (Id) ON DELETE CASCADE,
    QuoteText TEXT,
    UserId INTEGER NOT NULL REFERENCES "User" (Id) ON DELETE CASCADE,
    DateSubmitted TEXT NOT NULL,
    IsActive INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IX_Quote_EpisodeId ON Quote (EpisodeId);
CREATE INDEX IX_Quote_UserId ON Quote (UserId);

CREATE TABLE Goof (
    Id INTEGER PRIMARY KEY NOT NULL,
    EpisodeId INTEGER NOT NULL REFERENCES Episode (Id) ON DELETE CASCADE,
    GoofText TEXT,
    UserId INTEGER NOT NULL REFERENCES "User" (Id) ON DELETE CASCADE,
    DateSubmitted TEXT NOT NULL,
    IsActive INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IX_Goof_EpisodeId ON Goof (EpisodeId);
CREATE INDEX IX_Goof_UserId ON Goof (UserId);

CREATE TABLE Cultural (
    Id INTEGER PRIMARY KEY NOT NULL,
    EpisodeId INTEGER NOT NULL REFERENCES Episode (Id) ON DELETE CASCADE,
    CulturalText TEXT,
    UserId INTEGER NOT NULL REFERENCES "User" (Id) ON DELETE CASCADE,
    DateSubmitted TEXT NOT NULL,
    IsActive INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IX_Cultural_EpisodeId ON Cultural (EpisodeId);
CREATE INDEX IX_Cultural_UserId ON Cultural (UserId);

CREATE TABLE CrewLink (
    Id INTEGER PRIMARY KEY NOT NULL,
    CrewName TEXT NOT NULL COLLATE NOCASE,
    ImdbNameID TEXT NOT NULL
);
CREATE INDEX IX_CrewLink_CrewName ON CrewLink (CrewName);

-- UserId has no foreign key in the legacy model either.
CREATE TABLE Timeline (
    Id INTEGER PRIMARY KEY NOT NULL,
    Date TEXT NOT NULL,
    Message TEXT NOT NULL,
    UserId INTEGER NOT NULL
);

CREATE TABLE Page (
    Id INTEGER PRIMARY KEY NOT NULL,
    Name TEXT NOT NULL,
    Url TEXT NOT NULL COLLATE NOCASE,
    Title TEXT NOT NULL,
    Content TEXT
);
CREATE UNIQUE INDEX IX_Page_Url ON Page (Url);

CREATE TABLE Settings (
    Id INTEGER PRIMARY KEY NOT NULL,
    SettingName TEXT NOT NULL,
    SettingValue TEXT NOT NULL
);
