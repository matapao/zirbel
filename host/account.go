package main

import (
	"errors"
	"os"
	"path/filepath"
	"runtime"
)

// The per-user account folder, mirroring packages/server/account.ts: a box's
// paired devices and switches live here, never in the project data folder.

var errNotPrivate = errors.New("zirbel account storage must be a private directory owned by this user")

// configDirectory is the platform's per-user configuration folder.
func configDirectory(home string) string {
	switch runtime.GOOS {
	case "darwin":
		return filepath.Join(home, "Library", "Application Support")
	case "windows":
		return firstOf(os.Getenv("LOCALAPPDATA"), filepath.Join(home, "AppData", "Local"))
	}
	return firstOf(os.Getenv("XDG_CONFIG_HOME"), filepath.Join(home, ".config"))
}

// accountDirectory is the folder account.ts names: the private folder a host
// that runs apps gives (app_host.go), else ZIRBEL_ACCOUNT_DIR, else Zirbel in
// the platform's per-user configuration folder.
func accountDirectory(hosted *appHost) (string, error) {
	if hosted.account == "" {
		return "", errors.New("zirbel account storage needs a home directory or ZIRBEL_ACCOUNT_DIR")
	}
	if !filepath.IsAbs(hosted.account) {
		return "", errors.New("zirbel account storage requires an absolute path")
	}
	return hosted.account, nil
}

// privateDirectory makes a folder only this user may use; one that isn't
// private and theirs is refused, as privateDirectory in account.ts does.
func privateDirectory(directory string) error {
	if err := os.MkdirAll(directory, 0o700); err != nil {
		return err
	}
	info, err := os.Lstat(directory)
	if err != nil {
		return err
	}
	if !info.IsDir() || !ownedByMe(info) || (runtime.GOOS != "windows" && info.Mode().Perm()&0o077 != 0) {
		return errNotPrivate
	}
	return nil
}
