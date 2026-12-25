package main

import "testing"

func TestMakeFileURLWindowsDrive(t *testing.T) {
	got := makeFileURL(\`C:\\Users\\Writer\\AppData\\Local\\NForge\\app\\index.html\`)
	want := \`file:///C:/Users/Writer/AppData/Local/NForge/app/index.html\`
	if got != want {
		t.Fatalf("makeFileURL() = %q, want %q", got, want)
	}
}

func TestMakeFileURLPosix(t *testing.T) {
	got := makeFileURL(\`/home/writer/N Forge/index.html\`)
	want := \`file:///home/writer/N%20Forge/index.html\`
	if got != want {
		t.Fatalf("makeFileURL() = %q, want %q", got, want)
	}
}
