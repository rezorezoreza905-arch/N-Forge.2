//go:build windows

package main

import (
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"syscall"
	"unsafe"
)

var (
	user32         = syscall.NewLazyDLL("user32.dll")
	procMessageBox = user32.NewProc("MessageBoxW")
)

func runApp() {
	local := os.Getenv("LOCALAPPDATA")
	if local == "" {
		if d, err := os.UserConfigDir(); err == nil {
			local = d
		}
	}
	if local == "" {
		showError("Could not locate the Windows user data directory.")
		return
	}

	appDir := filepath.Join(local, "NForge", "app")
	if err := os.MkdirAll(appDir, 0755); err != nil {
		showError("Could not create the application data directory:\n" + err.Error())
		return
	}
	for _, name := range []string{"index.html", "app.css", "app.js", "i18n.js", "board-selection.js", "nforge-icon.svg", "nforge-icon.png"} {
		data, err := appFiles.ReadFile(filepath.ToSlash(filepath.Join("web", name)))
		if err != nil {
			showError("An application resource is missing: " + name)
			return
		}
		if err := os.WriteFile(filepath.Join(appDir, name), data, 0644); err != nil {
			showError("Could not unpack an application resource:\n" + err.Error())
			return
		}
	}

	browser := findBrowser()
	if browser == "" {
		showError("N Forge requires Microsoft Edge or Google Chrome.\n\nInstall or update one of these browsers, then launch N Forge again.")
		return
	}

	index := filepath.Join(appDir, "index.html")
	fileURL := makeFileURL(index)
	profile := filepath.Join(local, "NForge", "BrowserProfile")
	if err := os.MkdirAll(profile, 0755); err != nil {
		showError("Could not create local application storage:\n" + err.Error())
		return
	}
	args := []string{
		"--app=" + fileURL,
		"--user-data-dir=" + profile,
		"--no-first-run",
		"--no-default-browser-check",
		"--disable-features=Translate,msEdgeSidebarV2",
		"--new-window",
		"--window-size=1540,960",
	}
	cmd := exec.Command(browser, args...)
	cmd.Dir = appDir
	cmd.SysProcAttr = &syscall.SysProcAttr{HideWindow: true}
	if err := cmd.Start(); err != nil {
		showError("N Forge could not be opened.\n\n" + err.Error())
		return
	}
}

func findBrowser() string {
	candidates := []string{}
	pf := os.Getenv("ProgramFiles")
	pfx := os.Getenv("ProgramFiles(x86)")
	local := os.Getenv("LOCALAPPDATA")
	if pf != "" {
		candidates = append(candidates, filepath.Join(pf, "Google", "Chrome", "Application", "chrome.exe"), filepath.Join(pf, "Microsoft", "Edge", "Application", "msedge.exe"))
	}
	if pfx != "" {
		candidates = append(candidates, filepath.Join(pfx, "Google", "Chrome", "Application", "chrome.exe"), filepath.Join(pfx, "Microsoft", "Edge", "Application", "msedge.exe"))
	}
	if local != "" {
		candidates = append(candidates, filepath.Join(local, "Google", "Chrome", "Application", "chrome.exe"), filepath.Join(local, "Microsoft", "Edge", "Application", "msedge.exe"))
	}
	candidates = append(candidates, "chrome.exe", "msedge.exe")
	for _, candidate := range candidates {
		if strings.Contains(candidate, string(filepath.Separator)) {
			if st, err := os.Stat(candidate); err == nil && !st.IsDir() {
				return candidate
			}
		} else if found, err := exec.LookPath(candidate); err == nil {
			return found
		}
	}
	return ""
}

func showError(message string) {
	title, _ := syscall.UTF16PtrFromString("N Forge")
	text, _ := syscall.UTF16PtrFromString(fmt.Sprintf("%s", message))
	procMessageBox.Call(0, uintptr(unsafe.Pointer(text)), uintptr(unsafe.Pointer(title)), 0x10|0x1000)
}
