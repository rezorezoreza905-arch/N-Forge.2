//go:build !windows

package main

import (
	"fmt"
	"os"
	"path/filepath"
)

func runApp() {
	dir := filepath.Join(".", "NForge-Preview")
	_ = os.MkdirAll(dir, 0755)
	for _, name := range []string{"index.html", "app.css", "app.js", "i18n.js", "board-selection.js", "nforge-icon.svg", "nforge-icon.png"} {
		b, err := appFiles.ReadFile(filepath.ToSlash(filepath.Join("web", name)))
		if err == nil {
			_ = os.WriteFile(filepath.Join(dir, name), b, 0644)
		}
	}
	fmt.Println("Preview files written to", dir, "— open index.html in a browser.")
}
