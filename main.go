package main

import (
	"embed"
)

// The full offline authoring workspace is bundled into the Windows application.
//
//go:embed web/*
var appFiles embed.FS

func main() { runApp() }
