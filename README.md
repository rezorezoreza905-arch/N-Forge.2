# N Forge — Story Worldbuilding Studio

An offline-first writing and worldbuilding workspace for Windows.

## Modules
- Character database: backstory, appearance, personality, powers, goals and relationships.
- Groups and factions with leaders, members, allies, rivals and history.
- Visual connection board with movable cards, multi-selection and labeled relationship links.
- Parallel story timelines with plotline lanes and events.
- Locations atlas and lore encyclopedia.
- Manuscript library organized as Book → Volume → Arc → Chapter.
- Idea notebook, research references, backup and restore, and manuscript export.

## First launch
N Forge starts with an empty workspace. No sample project is created. English is the default language; Persian can be selected in Settings.

## Connection board
Select cards by clicking them one by one (Ctrl is not required). Click a selected card again to deselect it. Select two or more cards and choose **Connect selected** to create pairwise links between every selected card. Existing links are updated instead of duplicated.

## Windows
The Windows package includes a per-user installer and portable executable. Projects are stored locally. The installer supports a custom destination, optional shortcuts and Windows Installed Apps uninstaller registration. Uninstalling preserves the user's projects unless removal of app data is explicitly selected.

The desktop launcher opens the bundled workspace in Chrome or Microsoft Edge app mode. No localhost server is used.

## Build from source
Requirements: Go 1.22+, Node.js 22+ for JavaScript tests, and Windows x64. See [BUILDING.md](BUILDING.md).

## License
MIT. See [LICENSE](LICENSE).
