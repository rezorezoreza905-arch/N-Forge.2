package main

import (
	"net/url"
	"strings"
)

// makeFileURL returns a standards-compliant file:/// URL for an absolute
// Windows or POSIX path.
func makeFileURL(path string) string {
	path = strings.ReplaceAll(path, \`\\\`, "/")
	if !strings.HasPrefix(path, "/") {
		path = "/" + path
	}
	return (&url.URL{Scheme: "file", Path: path}).String()
}
