# Graph Report - tricky-51515  (2026-12-10)

## Corpus Check
- 5 files · ~11,514 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: .css 1)

## Summary
- 116 nodes · 236 edges · 7 communities
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- lab.js
- activities.js
- labBody
- handleAction
- app.js
- lesson.js
- Aprende robótica con LEGO MINDSTORMS

## God Nodes (most connected - your core abstractions)
1. `labBody()` - 21 edges
2. `handleAction()` - 16 edges
3. `job()` - 12 edges
4. `programBoard()` - 12 edges
5. `renderLab()` - 11 edges
6. `trial()` - 10 edges
7. `progStart()` - 9 edges
8. `act()` - 7 edges
9. `startJob()` - 7 edges
10. `playback()` - 7 edges

## Surprising Connections (you probably didn't know these)
- `spinMotor()` --indirect_call--> `renderLab()`  [INFERRED]
  activities.js → lab.js
- `ledSequence()` --indirect_call--> `renderLab()`  [INFERRED]
  activities.js → lab.js

## Import Cycles
- None detected.

## Communities (7 total, 0 thin omitted)

### Community 0 - "lab.js"
Cohesion: 0.09
Nodes (26): appZones, arrows, blank, blockTypes, book, breadArt, breadSteps, cats (+18 more)

### Community 1 - "activities.js"
Cohesion: 0.11
Nodes (12): challengeArt(), extraAction(), isoBoard(), isoPoint(), ledSequence(), patternNames, patterns, reduced() (+4 more)

### Community 2 - "labBody"
Cohesion: 0.28
Nodes (18): act(), board(), detail(), distanceControls(), hero(), ico(), labBody(), matrix() (+10 more)

### Community 3 - "handleAction"
Cohesion: 0.28
Nodes (18): clearProgram(), cmdInfo(), handleAction(), insertCommand(), job(), labInput(), paintTrack(), pauseJob() (+10 more)

### Community 4 - "app.js"
Cohesion: 0.33
Nodes (7): drawSlide(), go(), notesSync(), openNotes(), setLook(), showMessage(), targets

### Community 5 - "lesson.js"
Cohesion: 0.20
Nodes (5): basePorts, chapters, lesson, portNames, ports

### Community 6 - "Aprende robótica con LEGO MINDSTORMS"
Cohesion: 0.25
Nodes (7): Abrir y proyectar, Actividades, Aprende robótica con LEGO MINDSTORMS, Distribución de los 90 minutos, Editar o publicar, Fuentes, Preparar el robot del aula

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `renderLab()` connect `handleAction` to `lab.js`, `activities.js`, `labBody`?**
  _High betweenness centrality (0.238) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `handleAction()` (e.g. with `progStart()` and `renderLab()`) actually correct?**
  _`handleAction()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `lab.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08831908831908832 - nodes in this community are weakly interconnected._
- **Why does `spinMotor()` connect `activities.js` to `handleAction`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `renderLab()` (e.g. with `ledSequence()` and `spinMotor()`) actually correct?**
  _`renderLab()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `activities.js` be split into smaller, more focused modules?**
  _Cohesion score 0.11 - nodes in this community are weakly interconnected._
- **Why does `ledSequence()` connect `activities.js` to `handleAction`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._