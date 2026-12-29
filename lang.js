/* English is in the page itself; this holds the German. Keys are the English texts exactly as they appear. To change a German line, edit the right-hand side. */
const GERMAN = {
  'Skip to content': 'Zum Inhalt springen',
  'Research': 'Forschung', 'Publications': 'Publikationen', 'Origins': 'Anfänge', 'Contact': 'Kontakt',
  'I work on algorithms and compilers for physical AI and help design the event-driven chips they run on, for real-time planning, optimization and control at low energy.': 'Ich arbeite an Algorithmen und Compilern für Physical AI und wirke am Design der ereignisgesteuerten Chips mit: für Planung, Optimierung und Regelung in Echtzeit bei wenig Energie.',
  'Play the drums': 'Schlagzeug spielen',
  'Show only the pixels that change': 'Nur Pixel zeigen, die sich ändern',
  'This is how an event camera sees: pixels report changes in brightness, not whole images.': 'So sieht eine Eventkamera: Pixel melden Helligkeitsänderungen statt ganzer Bilder.',
  'Event-driven computing for physical AI': 'Ereignisgesteuertes Rechnen für Physical AI',
  'The target is a spatial dataflow architecture: many small cores with local memory that compute only when a message arrives. I work on the algorithms and the compiler, and help design the hardware.': 'Zielplattform ist eine räumliche Datenflussarchitektur: viele kleine Kerne mit lokalem Speicher, die nur rechnen, wenn eine Nachricht eintrifft. Ich arbeite an Algorithmen und Compiler und wirke am Hardware-Design mit.',
  'Control': 'Regelung', 'Motion planning': 'Bewegungsplanung', 'Graph search': 'Graphensuche', 'Optimization': 'Optimierung', 'Compiler': 'Compiler',
  'The problem': 'Das Problem', 'The chip': 'Der Chip', 'Pause': 'Pause', 'Play': 'Abspielen',
  'My role': 'Meine Rolle',
  'Project lead and main developer, from concept to implementation.': 'Projektleitung und federführende Entwicklung, vom Konzept bis zur Umsetzung.',
  'Contributor.': 'Mitwirkung.',
  'Model predictive control': 'Modellprädiktive Regelung',
  'A quadratic program over a receding horizon, re-solved every few milliseconds under hard constraints. Each column of cores holds one time step and sends only when its variables change. Applied to humanoids, quadrupeds and quadrotors.': 'Ein quadratisches Programm über einen gleitenden Horizont, alle paar Millisekunden unter harten Nebenbedingungen neu gelöst. Jede Spalte von Kernen hält einen Zeitschritt und sendet nur, wenn sich ihre Variablen ändern. Angewandt auf Humanoide, Vierbeiner und Quadrokopter.',
  'lower energy-delay product than OSQP on laptop and embedded CPUs and a desktop GPU, solving in under 10 ms on Loihi 2.': 'niedrigeres Energie-Verzögerungs-Produkt als OSQP auf Laptop- und Embedded-CPUs sowie auf einer Desktop-GPU, bei Lösungszeiten unter 10 ms auf Loihi 2.',
  'Paper': 'Paper',
  '. Next: closing the loop on a physical robot. More soon.': '. Als Nächstes: der geschlossene Regelkreis auf einem echten Roboter. Bald mehr.',
  'Fast, collision-free motion in tight, cluttered spaces. Current focus: AIMM, a mobile manipulator, at a workbench.': 'Schnelle, kollisionsfreie Bewegungen in engen, vollgestellten Umgebungen. Aktueller Schwerpunkt: AIMM, ein mobiler Manipulator, an einer Werkbank.',
  'Work in progress. More soon.': 'In Arbeit. Bald mehr.',
  'Shortest paths in large graphs, recomputed when the graph changes. Used in navigation, logistics and robot planning.': 'Kürzeste Wege in großen Graphen, neu berechnet, wenn sich der Graph ändert. Einsatzgebiete sind Navigation, Logistik und Roboterplanung.',
  'patent applications on shortest-path and graph search for event-driven hardware.': 'Patentanmeldungen zu kürzesten Wegen und zur Graphensuche auf ereignisgesteuerter Hardware.',
  'See patents': 'Zu den Patenten', '. More soon.': '. Bald mehr.',
  'Combinatorial optimization': 'Kombinatorische Optimierung',
  'QUBO solved by parallel simulated annealing. Each binary variable updates from its neighbours’ states, and only flips are communicated.': 'QUBO, gelöst durch paralleles Simulated Annealing. Jede binäre Variable wird anhand der Zustände ihrer Nachbarn aktualisiert, und nur Zustandswechsel werden übertragen.',
  'more energy efficient, at best, than two CPU solvers, with feasible solutions in as little as 1 ms. Preliminary.': 'energieeffizienter als zwei CPU-Solver, im besten Fall. Zulässige Lösungen gibt es schon nach 1 ms. Vorläufige Ergebnisse.',
  'Compilers for AI accelerators': 'Compiler für KI-Beschleuniger',
  'Moving data costs more energy than computing on it. The compiler tiles a model across the cores and places communicating tiles close together.': 'Daten zu bewegen kostet mehr Energie, als mit ihnen zu rechnen. Der Compiler zerlegt ein Modell in Kacheln, verteilt sie auf die Kerne und platziert kommunizierende Kacheln nah beieinander.',
  'Co-developer: backend dialect development, profiling, and integrating robotics kernels into the compiler’s library, with input on its organization and on automatic optimization.': 'Mitentwicklung: Backend-Dialekte, Profiling und Integration von Robotik-Kerneln in die Compiler-Bibliothek, dazu Beiträge zu deren Aufbau und zur automatischen Optimierung.',
  'with OpenVINO and StableHLO, for the Loihi SDK. Lowers AI models from the framework to individual cores.': 'mit OpenVINO und StableHLO, für das Loihi SDK. Übersetzt KI-Modelle vom Framework bis auf einzelne Kerne.',
  'Simplified illustrations, not recordings of a chip.': 'Vereinfachte Darstellungen, keine Aufzeichnungen eines Chips.',
  'Replay the scan': 'Scan wiederholen',
  'Where it started': 'Wo es begann',
  'From 2018 to 2019 I worked on event cameras. They record no frames; each pixel independently reports changes in brightness. The processors I work with now use the same principle.': 'Von 2018 bis 2019 arbeitete ich an Eventkameras. Sie nehmen keine Einzelbilder auf; jedes Pixel meldet unabhängig Helligkeitsänderungen. Die Prozessoren, mit denen ich heute arbeite, nutzen dasselbe Prinzip.',
  'Fringes of light are projected onto a hand. The timing of the events gives the phase, and the phase gives depth. Published in 2020 as': 'Lichtstreifen werden auf eine Hand projiziert. Aus dem Timing der Events folgt die Phase, aus der Phase die Tiefe. Veröffentlicht 2020 als',
  'Recorded data; instruments drawn in, depth uncalibrated. Drag to rotate.': 'Echte Messdaten; Geräte eingezeichnet, Tiefe unkalibriert. Zum Drehen ziehen.', 'event camera': 'Eventkamera', 'projector': 'Projektor', 'Events': 'Events', 'Phase': 'Phase', 'Depth': 'Tiefe',
  'Even earlier, planes and drones': 'Noch früher: Flugzeuge und Drohnen', 'Project Vyoma, my college aerodesign team': 'Project Vyoma, mein Flugzeugbau-Team an der Hochschule', 'See photos': 'Fotos ansehen',
  'From 2013 to 2016 we built drones and planes and worked on autonomous flight. I later led the avionics and worked on the feasibility study and early design of the solar plane.': 'Von 2013 bis 2016 bauten wir Drohnen und Flugzeuge und arbeiteten am autonomen Flug. Später leitete ich die Avionik und arbeitete an der Machbarkeitsstudie und am frühen Entwurf des Solarflugzeugs.',
  'The solar plane': 'Das Solarflugzeug', 'A fixed-wing on the runway': 'Ein Starrflügler auf der Startbahn', 'A camera quadrotor': 'Ein Quadrokopter mit Kamera',
  'Patents': 'Patente', 'Speaking': 'Vorträge', 'Background': 'Werdegang',
  'arXiv preprint': 'arXiv-Preprint', 'IEEE Engineering in Medicine and Biology Conference. *Equal contribution': 'IEEE Engineering in Medicine and Biology Conference. *Zu gleichen Teilen beigetragen', 'Code': 'Code',
  'Granted.': 'Erteilt.', 'Application US 19/548,192': 'Anmeldung US 19/548,192', 'Application US 18/791,687': 'Anmeldung US 18/791,687', 'Application US 18/346,966': 'Anmeldung US 18/346,966',
  'Invited speaker and panelist, industry panel. IEEE ICRA, Vienna': 'Eingeladener Vortrag und Podiumsdiskussion, Industriepanel. IEEE ICRA, Wien', 'Hardware for AI, TUM Venture Labs, Munich': 'Hardware for AI, TUM Venture Labs, München', 'Invited speaker, SPCOM': 'Eingeladener Vortrag, SPCOM',
  '2022 to now': 'seit 2022', '2021 to now': 'seit 2021', '2019 to 2022': '2019 bis 2022', '2018 to 2019': '2018 bis 2019', '2016 to 2018': '2016 bis 2018', '2013 to 2016': '2013 bis 2016', '2012 to 2016': '2012 bis 2016', 
  'Doctoral candidate, computer science': 'Promotion, Informatik', 'Technical University of Munich, with Prof. Alin Albu-Schäffer and the German Aerospace Center (DLR)': 'Technische Universität München, bei Prof. Alin Albu-Schäffer und dem Deutschen Zentrum für Luft- und Raumfahrt (DLR)',
  'AI research scientist and engineer': 'KI-Forschung und -Entwicklung', 'Intel, Munich. Algorithms and compilers for neuromorphic architectures, with input to the hardware design': 'Intel, München. Algorithmen und Compiler für neuromorphe Architekturen, mit Beiträgen zum Hardware-Design',
  'Visiting researcher, neural circuit plasticity': 'Gastaufenthalt in der Forschung, Plastizität neuronaler Schaltkreise', 'Max Planck Institute for Brain Research, Frankfurt, with Prof. Julijana Gjorgjieva': 'Max-Planck-Institut für Hirnforschung, Frankfurt, bei Prof. Julijana Gjorgjieva',
  'MSc Neuroengineering, with honours': 'MSc Neuroengineering, mit Auszeichnung', 'Technical University of Munich': 'Technische Universität München',
  'Researcher, event-based 3D vision': 'Forschung, ereignisbasiertes 3D-Sehen', 'Indian Institute of Science, Bengaluru, with Prof. Chandra Sekhar Seelamantula, Department of Electrical Engineering': 'Indian Institute of Science, Bengaluru, bei Prof. Chandra Sekhar Seelamantula, Department of Electrical Engineering',
  'Associate software engineer': 'Softwareentwicklung', 'Avionics lead, Project Vyoma': 'Leitung Avionik, Project Vyoma', 'Student aerodesign team, R.V. College of Engineering.': 'Studentisches Flugzeugbau-Team, R.V. College of Engineering.', 'See the planes': 'Zu den Flugzeugen',
  'BE Electrical and Electronics Engineering': 'BE Elektrotechnik und Elektronik',
  'Where it’s going': 'Wohin es geht',
  'is Sanskrit for a house of machines: a workshop where anyone can take a machine from a drawing to simulation, training and a working build. Parts can be designed and prototyped there too, from motors to circuits and chips. Specialized fabs would make the rest.': 'ist Sanskrit für ein Haus der Maschinen: eine Werkstatt, in der jeder Mensch eine Maschine von der Zeichnung über Simulation und Training bis zum fertigen Bau bringen kann. Auch Teile lassen sich dort entwerfen und als Prototyp bauen, von Motoren über Schaltungen bis zu Chips. Den Rest würden spezialisierte Fabriken fertigen.',
  'I picture one long table: someone soldering, someone debugging, someone sketching the next idea, and the whole room looking up when the machine takes its first step.': 'Ich stelle mir einen langen Tisch vor: Jemand lötet, jemand sucht einen Fehler, jemand zeichnet die nächste Idee, und alle schauen auf, wenn die Maschine ihren ersten Schritt macht.',
  'Build with me': 'Mitbauen',
  'Hi Ashish, I’d like to build with you. I’m curious about ': 'Hallo Ashish, ich möchte mitbauen. Mich interessiert ',
  'Separate website to follow.': 'Eine eigene Website folgt.',
  'Get in touch. I’d be glad to hear from you.': 'Melden Sie sich. Ich freue mich darauf.',
  'Write to me in English,': 'Schreiben Sie mir auf Englisch,', 'or': 'oder',
  'Outside work: tango, poetry and drums.': 'Privat: Tango, Lyrik und Schlagzeug.',
  'Name': 'Name', 'Your email': 'Ihre E-Mail', 'Message': 'Nachricht', 'Leave empty': 'Leer lassen',
  'Your name, email address, message and any attached beat reach me through the form service Web3Forms. I use them only to reply.': 'Ihr Name, Ihre E-Mail-Adresse, Ihre Nachricht und ein angehängter Beat erreichen mich über den Formulardienst Web3Forms. Ich verwende sie nur, um zu antworten.',
  'Send message': 'Nachricht senden', 'Munich, Germany': 'München, Deutschland',
  'A line map of Germany. Bavaria stands out in the south-east, and Munich glows within it.': 'Eine Linienkarte von Deutschland. Im Südosten ist Bayern hervorgehoben, darin leuchtet München.',
  'Testbed: Loihi 2, Intel’s neuromorphic research chip. The underlying questions, memory placement and sparse communication, apply to any low-power accelerator.': 'Testplattform: Loihi 2, Intels neuromorpher Forschungschip. Die Grundfragen, Speicherplatzierung und sparsame Kommunikation, stellen sich bei jedem energieeffizienten Beschleuniger.',
  'A small drawing of a chip in points of light, a few of its cores lighting up': 'Eine kleine Zeichnung eines Chips aus Lichtpunkten, einige seiner Kerne leuchten auf',
  /* the brain */
  'MSc at TU Munich, 2019 to 2022: computational neuroscience, neural recording, brain-inspired circuit design, and optimization and learning for motor control.': 'MSc an der TU München, 2019 bis 2022: Computational Neuroscience, Messung neuronaler Signale, vom Gehirn inspirierter Schaltungsentwurf sowie Optimierung und Lernen für die Bewegungssteuerung.',
  'Lamp colour by the state of both users: blue when both are stressed, purple when both are relaxed, otherwise white.': 'Lampenfarbe je nach Zustand beider Personen: blau, wenn beide gestresst sind, violett, wenn beide entspannt sind, sonst weiß.',
  'Two heads drawn in points of light send their brain waves to a lamp between them, which changes colour with their moods': 'Zwei Köpfe aus Lichtpunkten senden ihre Hirnströme an eine Lampe zwischen ihnen, die mit ihrer Stimmung die Farbe wechselt',
  'VibeLight, the lamp we built in 2020, beside the live EEG': 'VibeLight, unsere Lampe von 2020, neben dem Live-EEG',
  'stressed': 'gestresst',
  'relaxed': 'entspannt',
  'Response to the same signal before and after the circuit learns its connections. After learning, the signal reduces variability between trials. Each line is one trial of a simplified simulation.': 'Antwort auf dasselbe Signal vor und nach dem Lernen der Verbindungen. Danach verringert das Signal die Streuung zwischen den Durchläufen. Jede Linie ist ein Durchlauf einer vereinfachten Simulation.',
  'Two small circuits of excitatory and inhibitory cells, before and after learning, with their activity over several trials. Only after learning do the trials come together when a signal arrives.': 'Zwei kleine Schaltkreise aus erregenden und hemmenden Zellen, vor und nach dem Lernen, mit ihrer Aktivität in mehreren Durchläufen. Erst nach dem Lernen rücken die Durchläufe zusammen, wenn ein Signal eintrifft.',
  'before learning': 'vor dem Lernen',
  'after learning': 'nach dem Lernen',
  'signal': 'Signal',
  'excite': 'erregen',
  'inhibit': 'hemmen',
  'In 2020 five of us built VibeLight in under 24 hours: a networked lamp that shows a friend’s mood, estimated from EEG. It separated relaxed from stressed with 70 to 90 percent accuracy offline, and less reliably live. First place, IEEE Brain prize, BR41N.IO hackathon.': '2020 bauten wir zu fünft in weniger als 24 Stunden VibeLight: eine vernetzte Lampe, die die aus dem EEG geschätzte Stimmung eines Freundes anzeigt. Offline unterschied sie mit 70 bis 90 Prozent Genauigkeit zwischen entspannt und gestresst, live weniger zuverlässig. Erster Platz, IEEE-Brain-Preis, BR41N.IO-Hackathon.',
  'A desk lamp glowing blue beside a screen of live EEG signals': 'Eine blau leuchtende Schreibtischlampe neben einem Bildschirm mit EEG-Signalen in Echtzeit',
  'The same lamp glowing white': 'Dieselbe Lampe, weiß leuchtend',
  'The same lamp glowing purple': 'Dieselbe Lampe, violett leuchtend',
  'Then, the brain itself': 'Dann das Gehirn selbst',
  'Neuroengineering and brain-computer interfaces': 'Neuroengineering und Gehirn-Computer-Schnittstellen',
  'Read more': 'Mehr lesen',
  'See the brain work': 'Zur Arbeit am Gehirn',
  'Technical University of Munich. Thesis: Quadratic Programming on Neuromorphic Systems.': 'Technische Universität München. Masterarbeit: Quadratic Programming on Neuromorphic Systems.',
  'With colleagues I studied how the brain responds when an exoskeleton moves the wrong way. A mobile EEG headset detected the response in people watching the exoskeleton; results while wearing it were inconclusive. Published in 2021 as': 'Gemeinsam mit anderen untersuchte ich, wie das Gehirn reagiert, wenn sich ein Exoskelett falsch bewegt. Ein mobiles EEG-Headset erfasste die Reaktion bei Personen, die dem Exoskelett zusahen; beim Tragen blieben die Ergebnisse uneindeutig. Veröffentlicht 2021 als',
  'a comparative pilot study on error-related potentials': 'eine vergleichende Pilotstudie zu fehlerbezogenen Potentialen',
  'At the Max Planck Institute for Brain Research I modelled how a small cortical circuit learns its connections while staying stable and suppressing noise. I also joined a TU Munich lab project for the Cybathlon, a competition for people with disabilities using assistive technology.': 'Am Max-Planck-Institut für Hirnforschung modellierte ich, wie ein kleiner kortikaler Schaltkreis seine Verbindungen lernt, dabei stabil bleibt und Rauschen unterdrückt. An der TU München arbeitete ich außerdem an einem Praktikumsprojekt für den Cybathlon mit, einen Wettbewerb für Menschen mit Behinderungen, die technische Assistenzsysteme nutzen.',
  'My 2020 report for Max Planck proposed implementing such circuits on neuromorphic chips. My master’s thesis, Quadratic Programming on Neuromorphic Systems, was the start of my work on that hardware.': 'Mein Bericht für Max Planck von 2020 schlug vor, solche Schaltkreise auf neuromorphen Chips umzusetzen. Mit meiner Masterarbeit, Quadratic Programming on Neuromorphic Systems, begann meine Arbeit an dieser Hardware.',
  'Illustration. The arrow is the command; when the exoskeleton moves against it (orange), the EEG shows an error-related potential.': 'Darstellung. Der Pfeil ist der Befehl; bewegt sich das Exoskelett dagegen (orange), zeigt das EEG ein fehlerbezogenes Potential.',
  'An elbow exoskeleton, a head seen from above and its brain waves, drawn in points of light. When the exoskeleton moves against its command, the waves swing.': 'Ein Ellenbogen-Exoskelett, ein Kopf von oben und seine Hirnströme, gezeichnet aus Lichtpunkten. Bewegt sich das Exoskelett gegen seinen Befehl, schlagen die Wellen aus.',
  /* under each paper and patent, in the simple version only */
  'A brain-inspired chip that lets a robot plan its next moves quickly, on very little energy.': 'Ein vom Gehirn inspirierter Chip, mit dem ein Roboter seine nächsten Bewegungen schnell und mit sehr wenig Energie plant.',
  'Solving puzzles with a huge number of yes-or-no choices on a brain-inspired chip.': 'Rätsel mit sehr vielen Ja-oder-Nein-Entscheidungen, gelöst auf einem vom Gehirn inspirierten Chip.',
  'How the brain reacts when something goes wrong, measured while people use a robotic suit.': 'Wie das Gehirn reagiert, wenn etwas schiefgeht, gemessen an Menschen, die einen Roboteranzug nutzen.',
  'Measuring the shape of an object with moving light and a camera that sees only change.': 'Die Form eines Gegenstands messen, mit bewegtem Licht und einer Kamera, die nur Veränderung sieht.',
  'Predicting how warm a solar panel gets.': 'Vorhersagen, wie warm ein Solarmodul wird.',
  'Finding the best answer within strict rules, on a brain-inspired chip.': 'Die beste Lösung innerhalb strenger Regeln finden, auf einem vom Gehirn inspirierten Chip.',
  'Finding the best route when some roads cost more than others.': 'Den besten Weg finden, wenn manche Straßen mehr kosten als andere.',
  'Choosing the best of countless combinations, with many small processors that rarely need to talk.': 'Die beste aus unzähligen Kombinationen wählen, mit vielen kleinen Prozessoren, die selten miteinander sprechen müssen.',
  'Finding a way through a network, on a brain-inspired chip.': 'Einen Weg durch ein Netzwerk finden, auf einem vom Gehirn inspirierten Chip.',
  /* read aloud by screen readers */
  'Main': 'Hauptmenü', 'Problems': 'Probleme', 'Record': 'Laufbahn', 'Portrait of Ashish Rao Mangalore, smiling, in a black sweater': 'Porträt von Ashish Rao Mangalore, lächelnd, in schwarzem Pullover',
  'An animated illustration of the problem': 'Eine animierte Darstellung des Problems', 'A grid of cores. They light up when they receive a message.': 'Ein Raster aus Kernen. Sie leuchten auf, wenn sie eine Nachricht erhalten.',
  'A projector moves bent fringes of light over an open hand, an event camera records the changes, and their timing becomes a three-dimensional point cloud of the hand. Use the left and right arrow keys to turn it.': 'Ein Projektor lässt Lichtstreifen über eine offene Hand wandern, eine Eventkamera zeichnet die Änderungen auf, und aus ihrem Timing entsteht eine dreidimensionale Punktwolke der Hand. Mit den Pfeiltasten links und rechts drehen.',
  'A solar-powered model plane and a drone, drawn in points of light, flying across a field of pixels that light up as it passes': 'Ein solarbetriebenes Modellflugzeug und eine Drohne aus Lichtpunkten fliegen über ein Feld von Pixeln, die dabei aufleuchten',
  'The solar plane on sandy ground, its long wing covered in solar cells': 'Das Solarflugzeug auf sandigem Boden, die lange Tragfläche mit Solarzellen bedeckt', 'A fixed-wing plane on a runway': 'Ein Starrflügelflugzeug auf einer Startbahn', 'A quadrotor at night, carrying a camera': 'Ein Quadrokopter mit Kamera bei Nacht',
  'Where I have worked and studied': 'Wo ich gearbeitet und studiert habe', 'German Aerospace Center (DLR)': 'Deutsches Zentrum für Luft- und Raumfahrt (DLR)', 'Max Planck Society': 'Max-Planck-Gesellschaft',
  'Yantraalaya: a letter Y made of robot joints, under a roof': 'Yantraalaya: ein Y aus Robotergelenken unter einem Dach', 'Play the milonga': 'Milonga abspielen', 'Stop': 'Stopp', 
  'A drum kit in points of light. Tap a drum to hear it, or use the keys 1 to 7.': 'Ein Schlagzeug aus Lichtpunkten. Tippen Sie auf eine Trommel, um sie zu hören, oder nutzen Sie die Tasten 1 bis 7.',
  'Surprise me': 'Überrasch mich', 'Undo': 'Rückgängig', '+ Add track': '+ Spur hinzufügen', 'Notes': 'Noten', 'Start over': 'Neu beginnen', 'Undone.': 'Rückgängig gemacht.', 'Cleared. Undo brings it back.': 'Alles gelöscht. „Rückgängig“ holt es zurück.', 'Track': 'Spur', 'Remove track': 'Spur entfernen', 'Speed': 'Tempo',
  'Club': 'Club', 'Studio': 'Studio', 'Jazz': 'Jazz', 'Metal': 'Metal', 'Your beat': 'Ihr Beat', 'Drum kit of the milonga': 'Schlagzeug der Milonga', 'Drum kit of your beat': 'Schlagzeug Ihres Beats', 'Slow': 'Langsam', 'Medium': 'Mittel', 'Fast': 'Schnell',
  'Send me your beat': 'Beat an mich senden', 'Your beat is attached.': 'Ihr Beat ist angehängt.', 'Remove': 'Entfernen', 'Here’s a beat for you.': 'Hier ist ein Beat für Sie.',
  'The beat here is a milonga, the faster cousin of the tango.': 'Der Rhythmus hier ist eine Milonga, die schnellere Verwandte des Tangos.',
  'The beat, step by step': 'Der Beat, Schritt für Schritt', 'Mode': 'Modus', 'Beginner': 'Anfänger', 'Expert': 'Profi', 'Bars': 'Takte', 'All': 'Alle', 'Tracks': 'Spuren', 'Turn on or off:': 'An oder aus:',
  'Save as audio': 'Als Audio speichern', 'Save as MIDI': 'Als MIDI speichern',
  'Saved as a loop. It repeats without a gap.': 'Als Loop gespeichert. Er wiederholt sich ohne Lücke.',
  'Saved. Open it in any music program.': 'Gespeichert. Öffnen Sie die Datei in einem Musikprogramm.',
  'Milonga': 'Milonga', 'Crash': 'Crash', 'Hi-hat': 'Hi-Hat', 'High tom': 'Hohes Tom', 'Mid tom': 'Mittl. Tom', 'Snare': 'Snare', 'Floor tom': 'Stand-Tom', 'Kick': 'Bassdrum',
  'Tap a name to hear it, a square to add it.': 'Namen antippen zum Anhören, Felder zum Setzen.',
  'Splash': 'Zisch', 'Tick': 'Tick', 'High': 'Hoch', 'Middle': 'Mittel', 'Snap': 'Klack', 'Low': 'Tief', 'Boom': 'Bumm',
  'Now press play to hear it.': 'Zum Anhören jetzt auf Abspielen tippen.',
  'Playing. Change anything while it runs.': 'Läuft. Sie können dabei alles ändern.',
  'New track. It plays on top of the others.': 'Neue Spur. Sie läuft zusammen mit den anderen.',
  'Surprise! Tap again to add another track.': 'Überraschung! Noch einmal tippen für eine weitere Spur.',
  'Six tracks, all full. Undo or remove one to add more.': 'Sechs Spuren, alles voll. Für mehr bitte eine entfernen.',
  'Your beat stays here until you leave the page.': 'Ihr Beat bleibt, bis Sie die Seite verlassen.',
  'Somebody made this beat. Press play to hear it.': 'Diesen Beat hat jemand gemacht. Zum Anhören auf Abspielen tippen.',
  /* drawn or shown by the scripts */
  'target': 'Soll', 'plan': 'Plan', 'limit': 'Grenze', 'conflicts, falling': 'Konflikte, sinkend',
  'That email address looks incomplete.': 'Diese E-Mail-Adresse sieht unvollständig aus.', 'Please fill in all three fields.': 'Bitte füllen Sie alle drei Felder aus.', 'Thank you.': 'Danke.', 'Sending…': 'Wird gesendet …',
  'Please use two links at most.': 'Bitte verwenden Sie höchstens zwei Links.', 'That was quick. Please press send again in a moment.': 'Das ging schnell. Bitte klicken Sie gleich noch einmal auf Senden.',
  'That’s three messages within an hour. Please send the next one a little later.': 'Das waren drei Nachrichten in einer Stunde. Bitte senden Sie die nächste etwas später.',
  'The form isn’t connected yet, so nothing was sent. Please use LinkedIn for now.': 'Das Formular ist noch nicht verbunden, daher wurde nichts gesendet. Bitte nutzen Sie vorerst LinkedIn.',
  'Thank you. I’ll get back to you.': 'Danke. Ich melde mich bei Ihnen.', 'That didn’t go through. Your message is still here, please try again.': 'Das hat nicht geklappt. Ihre Nachricht ist noch da, bitte versuchen Sie es erneut.'
};
/* The simple version, in both languages: [English, German]. Keys are again the English texts as they appear on the page. Anything not listed stays as it is. */
const SIMPLE = {
  'Illustration. The arrow is the command; when the exoskeleton moves against it (orange), the EEG shows an error-related potential.': ['The arrow is the command. When the exoskeleton moves the other way (orange), the brain notices and the waves swing. A drawing, not a recording.', 'Der Pfeil ist der Befehl. Bewegt sich das Exoskelett in die andere Richtung (orange), bemerkt das Gehirn es, und die Wellen schlagen aus. Eine Zeichnung, keine Aufzeichnung.'],
  'I work on algorithms and compilers for physical AI and help design the event-driven chips they run on, for real-time planning, optimization and control at low energy.': ['I help robots think fast without using much energy. I work on the software, and I help design the chip it runs on, so each suits the other.', 'Ich helfe Robotern, schnell zu denken und dabei wenig Energie zu verbrauchen. Ich arbeite an der Software und helfe beim Entwurf des Chips, auf dem sie läuft, damit beide zueinander passen.'],
  'Show only the pixels that change': ['Show only what changes', 'Nur Veränderungen zeigen'],
  'Event-driven computing for physical AI': ['Brain-inspired chips for robots', 'Chips nach dem Vorbild des Gehirns, für Roboter'],
  'The target is a spatial dataflow architecture: many small cores with local memory that compute only when a message arrives. I work on the algorithms and the compiler, and help design the hardware.': ['Picture a room full of helpers, each with their own notebook. Nobody works until someone passes them a note. A chip built this way saves a great deal of energy, because most of it is resting.', 'Stellen Sie sich einen Raum voller Helfer vor, alle mit eigenem Notizbuch. Niemand arbeitet, bis ein Zettel ankommt. Ein Chip nach diesem Prinzip spart viel Energie, denn der größte Teil davon ruht.'],
  'Control': ['Moving well', 'Gut bewegen'], 'Motion planning': ['Reaching safely', 'Sicher greifen'], 'Graph search': ['Finding the way', 'Wege finden'], 'Optimization': ['Choosing best', 'Gut wählen'], 'Compiler': ['Translating', 'Übersetzen'],
  'The problem': ['The puzzle', 'Das Rätsel'], 'The chip': ['The chip: each square is a helper', 'Der Chip: jedes Quadrat ist ein Helfer'],
  'Project lead and main developer, from concept to implementation.': ['I had the idea, led the project and built most of it.', 'Ich hatte die Idee, habe das Projekt geleitet und das meiste davon umgesetzt.'],
  'Contributor.': ['I was part of the team.', 'Ich war Teil des Teams.'],
  'Model predictive control': ['Thinking a few steps ahead', 'Ein paar Schritte vorausdenken'],
  'A quadratic program over a receding horizon, re-solved every few milliseconds under hard constraints. Each column of cores holds one time step and sends only when its variables change. Applied to humanoids, quadrupeds and quadrotors.': ['When you cross a busy street, you keep adjusting your next few steps. A robot does the same, hundreds of times a second, without ever asking too much of its motors. It works for robots on two legs, on four, and in the air.', 'Wer über eine belebte Straße geht, passt ständig die nächsten Schritte an. Ein Roboter macht das genauso, Hunderte Male pro Sekunde, ohne seine Motoren zu überfordern. Das funktioniert auf zwei Beinen, auf vier und in der Luft.'],
  'lower energy-delay product than OSQP on laptop and embedded CPUs and a desktop GPU, solving in under 10 ms on Loihi 2.': ['better than standard software on ordinary chips, when energy and waiting time are multiplied together. A new plan takes less than a hundredth of a second.', 'besser als Standardsoftware auf gewöhnlichen Chips, wenn man Energie und Wartezeit multipliziert. Ein neuer Plan dauert weniger als eine Hundertstelsekunde.'],
  '. Next: closing the loop on a physical robot. More soon.': ['. Next: trying it on a real robot. More soon.', '. Als Nächstes: der Versuch auf einem echten Roboter. Bald mehr.'],
  'Fast, collision-free motion in tight, cluttered spaces. Current focus: AIMM, a mobile manipulator, at a workbench.': ['Reaching for a cup on a crowded table without knocking anything over is easy for you and hard for a robot. I work on making it quick and safe, here for a robot arm on wheels at a workbench.', 'Auf einem vollen Tisch nach einer Tasse greifen, ohne etwas umzustoßen: für Sie leicht, für einen Roboter schwer. Ich arbeite daran, dass es schnell und sicher gelingt, hier bei einem Roboterarm auf Rädern an einer Werkbank.'],
  'Shortest paths in large graphs, recomputed when the graph changes. Used in navigation, logistics and robot planning.': ['It is what your phone does when it finds the quickest way home, and finds another when a road is closed. Parcels and robots need the same answer, often on far bigger maps.', 'Das macht Ihr Handy, wenn es den schnellsten Heimweg sucht und bei einer gesperrten Straße einen neuen findet. Pakete und Roboter brauchen dieselbe Antwort, oft auf viel größeren Karten.'],
  'patent applications on shortest-path and graph search for event-driven hardware.': ['patent applications on finding the way with this kind of chip.', 'Patentanmeldungen zur Wegsuche mit dieser Art von Chip.'],
  'Combinatorial optimization': ['Too many choices to try them all', 'Zu viele Möglichkeiten, um alle zu testen'],
  'QUBO solved by parallel simulated annealing. Each binary variable updates from its neighbours’ states, and only flips are communicated.': ['Think of seating wedding guests so that nobody sits beside someone they dislike. Every guest changes seats when the neighbours give them a reason. At first there is a lot of shuffling, then the room settles.', 'Denken Sie an die Sitzordnung einer Hochzeit, bei der niemand neben jemandem sitzen soll, den er nicht mag. Jeder Gast wechselt den Platz, wenn die Nachbarn ihm einen Grund geben. Erst herrscht viel Bewegung, dann kommt der Saal zur Ruhe.'],
  'more energy efficient, at best, than two CPU solvers, with feasible solutions in as little as 1 ms. Preliminary.': ['more energy efficient, at best, than two programs on an ordinary chip, with a usable answer in as little as a thousandth of a second. Early results.', 'energieeffizienter als zwei Programme auf einem gewöhnlichen Chip, im besten Fall. Eine brauchbare Antwort gibt es schon nach einer Tausendstelsekunde. Erste Ergebnisse.'],
  'Compilers for AI accelerators': ['A translator between AI and chip', 'Ein Übersetzer zwischen KI und Chip'],
  'Moving data costs more energy than computing on it. The compiler tiles a model across the cores and places communicating tiles close together.': ['In a big kitchen, most time is lost carrying things around. So you split the recipe among the cooks, and let those who hand things to each other stand side by side. A compiler does this with an AI model on a chip.', 'In einer großen Küche geht die meiste Zeit beim Hin- und Hertragen verloren. Also teilt man das Rezept unter den Köchen auf, und wer dem anderen etwas reicht, steht direkt neben ihm. Genau das macht ein Compiler mit einem KI-Modell auf einem Chip.'],
  'Co-developer: backend dialect development, profiling, and integrating robotics kernels into the compiler’s library, with input on its organization and on automatic optimization.': ['I help build the part closest to the chip, measure where time is lost, and add ready-made building blocks for robots.', 'Ich entwickle den Teil mit, der dem Chip am nächsten ist, messe, wo Zeit verloren geht, und ergänze fertige Bausteine für Roboter.'],
  'with OpenVINO and StableHLO, for the Loihi SDK. Lowers AI models from the framework to individual cores.': ['is an open toolkit for building such translators. We use it to bring AI models onto Loihi, Intel’s brain-inspired chip.', 'ist ein offener Baukasten für solche Übersetzer. Damit bringen wir KI-Modelle auf Loihi, Intels Chip nach dem Vorbild des Gehirns.'],
  'Simplified illustrations, not recordings of a chip.': ['These are drawings to show the idea, not recordings of a real chip.', 'Diese Bilder veranschaulichen die Idee und sind keine Aufzeichnungen eines echten Chips.'],
  'From 2018 to 2019 I worked on event cameras. They record no frames; each pixel independently reports changes in brightness. The processors I work with now use the same principle.': ['In 2018 and 2019 I worked with an unusual camera. It takes no pictures. Each tiny dot in it reports only when the light changes, much as you notice a bird the moment it moves. Today I work with chips, and they work the same way: they do something only when something changes.', '2018 und 2019 habe ich mit einer ungewöhnlichen Kamera gearbeitet. Sie macht keine Bilder. Jeder winzige Punkt darin meldet sich nur, wenn sich das Licht ändert, so wie man einen Vogel bemerkt, sobald er sich bewegt. Heute arbeite ich mit Chips, und sie arbeiten genauso: Sie tun nur etwas, wenn sich etwas ändert.'],
  'Fringes of light are projected onto a hand. The timing of the events gives the phase, and the phase gives depth. Published in 2020 as': ['Here, stripes of light glide over a hand. Only the dots that see a change report it, and the timing gives the shape. Published in 2020 as', 'Hier gleiten Lichtstreifen über eine Hand. Nur die Punkte, die eine Änderung sehen, melden sie, und der Zeitpunkt verrät die Form. Veröffentlicht 2020 als'],
  'Events': ['Flashes', 'Blitze'], 'Phase': ['Timing', 'Zeitpunkt'], 'Depth': ['Shape', 'Form'],
  'Recorded data; instruments drawn in, depth uncalibrated. Drag to rotate.': ['A real recording, with the projector and the camera drawn in. Drag to turn it.', 'Eine echte Aufnahme, Projektor und Kamera sind dazugezeichnet. Zum Drehen ziehen.'],
  'event camera': ['special camera', 'Spezialkamera'],
  'Neuroengineering and brain-computer interfaces': ['Connecting brains and machines', 'Gehirn und Maschine verbinden'],
  'With colleagues I studied how the brain responds when an exoskeleton moves the wrong way. A mobile EEG headset detected the response in people watching the exoskeleton; results while wearing it were inconclusive. Published in 2021 as': ['My own work was on ways for brains and machines to understand each other. When something goes wrong, the brain reacts within a fraction of a second. With colleagues I found that a light headset can pick up that reaction when someone watches a robotic arm brace move the wrong way. A machine could use it to correct itself. Published in 2021 as', 'Ich selbst arbeitete daran, dass Gehirn und Maschine einander verstehen. Wenn etwas schiefgeht, reagiert das Gehirn im Bruchteil einer Sekunde. Gemeinsam mit anderen fand ich heraus, dass ein leichtes Headset diese Reaktion erfassen kann, wenn jemand zusieht, wie sich eine Roboterschiene für den Arm falsch bewegt. Eine Maschine könnte sich damit selbst korrigieren. Veröffentlicht 2021 als'],
  'At the Max Planck Institute for Brain Research I modelled how a small cortical circuit learns its connections while staying stable and suppressing noise. I also joined a TU Munich lab project for the Cybathlon, a competition for people with disabilities using assistive technology.': ['At the Max Planck Institute for Brain Research I used computer models to ask how a small piece of the brain can teach itself without getting out of control. I also joined a project for the Cybathlon, where people with disabilities compete using assistive technology.', 'Am Max-Planck-Institut für Hirnforschung ging ich mit Computermodellen der Frage nach, wie ein kleines Stück Gehirn sich selbst etwas beibringen kann, ohne außer Kontrolle zu geraten. Außerdem arbeitete ich an einem Projekt für den Cybathlon mit, bei dem Menschen mit Behinderungen mit technischen Hilfsmitteln antreten.'],
  'My 2020 report for Max Planck proposed implementing such circuits on neuromorphic chips. My master’s thesis, Quadratic Programming on Neuromorphic Systems, was the start of my work on that hardware.': ['In 2020 I suggested building chips that work like these brain circuits. For my master’s thesis I worked on such a chip, and I have worked on them since.', '2020 schlug ich vor, Chips zu bauen, die wie diese Schaltkreise im Gehirn arbeiten. In meiner Masterarbeit forschte ich an einem solchen Chip, und das tue ich bis heute.'],
  'In 2020 five of us built VibeLight in under 24 hours: a networked lamp that shows a friend’s mood, estimated from EEG. It separated relaxed from stressed with 70 to 90 percent accuracy offline, and less reliably live. First place, IEEE Brain prize, BR41N.IO hackathon.': ['In 2020, when friends could meet only on screens, five of us built VibeLight in under 24 hours: a lamp that shows how the people you miss are feeling. A cap reads their brain signals, a computer guesses whether they are relaxed or stressed, and your lamp changes colour. It won first place at a contest for connecting brains and computers.', '2020, als Freunde sich nur über Bildschirme sehen konnten, bauten wir zu fünft in weniger als 24 Stunden VibeLight: eine Lampe, die zeigt, wie es den Menschen geht, die man vermisst. Eine Kappe misst ihre Hirnsignale, ein Computer schätzt, ob sie entspannt oder gestresst sind, und die Lampe wechselt die Farbe. Dafür gab es den ersten Platz bei einem Wettbewerb, der Gehirn und Computer verbindet.'],
  'Response to the same signal before and after the circuit learns its connections. After learning, the signal reduces variability between trials. Each line is one trial of a simplified simulation.': ['The same message reaches the same bit of brain twice. Before it has learned, every try comes out differently. After it has learned, the message calms it down and the tries agree. A simplified simulation.', 'Dieselbe Nachricht erreicht dasselbe Stückchen Gehirn zweimal. Bevor es gelernt hat, fällt jeder Versuch anders aus. Danach wirkt die Nachricht beruhigend, und die Versuche stimmen überein. Eine vereinfachte Simulation.'],
  'excite': ['speed up', 'anregen'], 'inhibit': ['slow down', 'bremsen'], 'signal': ['message', 'Nachricht'],
  'Testbed: Loihi 2, Intel’s neuromorphic research chip. The underlying questions, memory placement and sparse communication, apply to any low-power accelerator.': ['I try these ideas out on Loihi 2, an experimental Intel chip inspired by the brain. The ideas themselves are meant for any machine that has to think quickly on little energy.', 'Ich erprobe diese Ideen auf Loihi 2, einem experimentellen Chip von Intel nach dem Vorbild des Gehirns. Gedacht sind sie für jede Maschine, die schnell und mit wenig Energie denken muss.'],
  'MSc at TU Munich, 2019 to 2022: computational neuroscience, neural recording, brain-inspired circuit design, and optimization and learning for motor control.': ['For my master’s at TU Munich, from 2019 to 2022, I studied how the brain works, how to listen to it, and how to build electronics and robots that borrow its tricks.', 'In meinem Masterstudium an der TU München, von 2019 bis 2022, lernte ich, wie das Gehirn arbeitet, wie man ihm zuhört und wie man Elektronik und Roboter baut, die sich etwas von ihm abschauen.'],
  'Project Vyoma, my college aerodesign team': ['Project Vyoma, the student team I built aircraft with', 'Project Vyoma, mein studentisches Team für Flugzeugbau'],
  'From 2013 to 2016 we built drones and planes and worked on autonomous flight. I later led the avionics and worked on the feasibility study and early design of the solar plane.': ['From 2013 to 2016 we built drones and planes, broke plenty of both, and worked on making them fly themselves. I later led the work on their electronics, and helped plan a plane that runs on sunlight.', 'Von 2013 bis 2016 haben wir Drohnen und Flugzeuge gebaut, etliche davon zu Bruch geflogen und daran gearbeitet, dass sie von selbst fliegen. Später leitete ich die Arbeit an der Elektronik und half bei der Planung eines Flugzeugs, das mit Sonnenlicht fliegt.'],
  'Intel, Munich. Algorithms and compilers for neuromorphic architectures, with input to the hardware design': ['Intel, Munich. Software for brain-inspired chips, and help with designing the chips', 'Intel, München. Software für Chips nach dem Vorbild des Gehirns und Mithilfe bei deren Entwurf'],
  'Visiting researcher, neural circuit plasticity': ['Visiting researcher: how connections in the brain change', 'Gastaufenthalt in der Forschung: wie sich Verbindungen im Gehirn verändern'],
  'Researcher, event-based 3D vision': ['Researcher: seeing in 3D with a new kind of camera', 'Forschung: räumliches Sehen mit einer neuen Art von Kamera'],
  'Avionics lead, Project Vyoma': ['Head of flight electronics, Project Vyoma', 'Leitung Flugelektronik, Project Vyoma'],
  'target': ['goal', 'Ziel'], 'conflicts, falling': ['unhappy guests', 'unzufriedene Gäste']
};
/* Where long German words may break, so that justified lines stay evenly spaced in every browser. */
const BREAKS = new Map(('akti|vi|tät aktua|li|siert ak|tu|el|ler al|go|rith|men an|ge|häng|ter an|ge|wandt ant|wor|ten ar|bei|te ar|bei|te|te ar|bei|te|ten ar|chi|tek|tu|ren as|sis|tenz|sys|te|me auf|zeich|nung auf|zeich|nun|gen au|to|ma|ti|schen au|to|no|men bau|kas|ten bau|stei|ne be|hin|de|run|gen bei|brin|gen bei|ein|an|der be|rech|net be|ru|hi|gend be|schleu|ni|ger be|we|gun|gen be|we|gungs|steue|rung bi|blio|thek bild|schir|me brauch|ba|re bruch|teil com|pi|ler com|pi|lern com|pu|ter|mo|del|len com|pu|tern dar|stel|lung dar|stel|lun|gen da|ten|fluss|ar|chi|tek|tur da|zu|ge|zeich|net durch|lauf durch|läu|fen ein|ge|zeich|net ein|satz|ge|bie|te ein|trifft ein|zel|bil|der elek|tro|nik ener|gie|be|darf ener|gie|ef|fi|zi|en|ten ener|gie|ef|fi|zi|en|ter ent|fer|nen ent|schei|dun|gen ent|spannt ent|wer|fen ent|wick|le ent|wick|lung er|eig|nis|ge|steu|er|ten er|eig|nis|ge|steu|er|ter er|geb|nis|se er|re|gen|den er|rei|chen event|ka|me|ra event|ka|me|ras exo|ske|lett ex|pe|ri|men|tel|len fach|rich|tun|gen fe|der|füh|ren|de feh|ler|be|zo|ge|nen feh|ler|be|zo|ge|nes flug|zeug|bau flug|zeu|ge flug|zeugs for|mu|lar|dienst for|schung for|schungs|chip funk|tio|niert ge|ar|bei|tet ge|gen|stands ge|mein|sam ge|nau|ig|keit ge|schlos|se|ne ge|schätz|te ge|sperr|ten ge|stresst ge|wöhn|li|chen ge|zeich|net glei|ten|den gra|phen|su|che grund|fra|gen hel|lig|keits|än|de|run|gen hem|men|den her|tra|gen her|vor|ge|ho|ben hilfs|mit|teln hirn|for|schung hirn|si|gna|le hirn|strö|me hu|ma|no|ide hun|derts|tel|se|kun|de in|ner|halb in|spi|rier|ten in|spi|rier|ter in|te|gra|ti|on kol|li|si|ons|freie kom|bi|na|tio|nen kom|mu|ni|ka|ti|on kom|mu|ni|zie|ren|de kon|trol|le kor|ri|gie|ren kor|ti|ka|ler kür|zes|ten lam|pen|far|be licht|punk|ten licht|strei|fen lö|sungs|zei|ten mach|bar|keits|stu|die ma|ni|pu|la|tor ma|schi|nen mas|ter|ar|beit mas|ter|stu|di|um mess|da|ten mil|li|se|kun|den mit|ein|an|der mo|del|lier|te mul|ti|pli|ziert nach|richt nach|rich|ten na|vi|ga|ti|on ne|ben|be|din|gun|gen neu|gie|ri|gen neu|ro|mor|phe neu|ro|mor|phen neu|ro|mor|pher neu|ro|na|ler nied|ri|ge|res no|tiz|buch op|ti|mie|rung par|al|le|les pa|tent|an|mel|dun|gen pi|lot|stu|die pla|nung plat|ziert po|ten|ti|al po|ten|tia|len prak|ti|kums|pro|jekt pro|gram|me pro|jekt|lei|tung pro|jek|tor pro|ji|ziert pro|zes|so|ren punkt|wol|ke qua|dra|ti|sches qua|dro|ko|pter raum|fahrt re|ge|lung re|gel|kreis ro|bo|ter|an|zug ro|bo|ter|arm ro|bo|ter|pla|nung ro|bo|ter|schie|ne räum|li|che schalt|kreis schalt|krei|se schal|tun|gen schal|tungs|ent|wurf schief|geht schlag|zeug schnells|ten schnitt|stel|len schrei|ben schwer|punkt si|mu|la|ti|on sitz|ord|nung so|lar|flug|zeugs son|nen|licht spei|cher|plat|zie|rung spe|zia|li|sier|te stan|dard|soft|ware steue|rung stück|chen tau|sends|tel|se|kun|de tech|ni|sche tech|ni|schen test|platt|form um|ge|bun|gen um|ge|setzt um|set|zung um|zu|set|zen um|zu|sto|ßen un|ab|hän|gig un|ein|deu|tig un|ge|wöhn|li|chen uni|ver|si|tät un|ka|li|briert un|ter|drückt un|ter|schied un|ter|such|te un|zäh|li|gen va|ria|blen ver|an|schau|li|chen ver|bin|det ver|bin|dun|gen ver|brau|chen ver|bun|den ver|ein|fach|te ver|ein|fach|ten ver|glei|chen|de ver|netz|te ver|rin|gert ver|ste|hen ver|zö|ge|rungs ver|än|dern ver|än|de|rung ver|öf|fent|licht vier|bei|ner voll|ge|stell|ten vor|läu|fi|ge war|te|zeit werk|statt wett|be|werb zeich|nung zeit|punkt zeit|schritt ziel|platt|form zu|ein|an|der zu|läs|si|ge zu|stands|wech|sel zu|ver|läs|sig än|de|run|gen über|for|dern über|set|zer über|setzt über|tra|gen').split(' ').map(w => [w.replaceAll('|', ''), w.split('|')]));
const soften = s => s.replace(/[a-zäöüß]{8,}/gi, w => { const parts = BREAKS.get(w.toLowerCase()); if (!parts) return w; let i = 0; return parts.map(p => { const at = i; i += p.length; return (at > 2 && w.length - at > 3 ? '\u00ad' : '') + w.slice(at, i); }).join(''); });
let german = false, simple = false;
const T = s => simple && SIMPLE[s] ? SIMPLE[s][+german] : german && GERMAN[s] || s;
{
  const root = document.documentElement, button = document.getElementById('lang'), plain = document.getElementById('simple'), texts = [], labels = [], tidy = s => s.replace(/[ \u00a0\n\t]+/g, ' ').trim();
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) { const n = walk.currentNode, p = n.parentElement; if (tidy(n.data) && !p.closest('script,style,#lang,#simple,#pause,#beat,#tip,#layers,#grid,#said,.tongues [lang]')) texts.push([n, n.data, tidy(n.data)]); }
  for (const e of document.querySelectorAll('[aria-label],[alt]')) for (const a of ['aria-label', 'alt']) if (e.getAttribute(a) && e !== button) labels.push([e, a, e.getAttribute(a)]);
  const write = (de, easy) => {
    german = de; simple = easy; root.lang = de ? 'de' : 'en';
    for (const [n, whole, key] of texts) n.data = T(key) !== key ? whole.match(/^\s*/)[0] + (german && n.parentElement.closest('p,figcaption') ? soften(T(key)) : T(key)) + whole.match(/\s*$/)[0] : whole;
  };
  /* Nothing moves when the language changes: every text keeps the room that the longer of its two versions needs. */
  const inline = e => ['inline', 'contents'].includes(getComputedStyle(e).display), blocks = new Set();
  for (const [n] of texts) { let e = n.parentElement; while (inline(e)) e = e.parentElement; blocks.add(e); }
  /* a title with a paragraph right below it gets a line box of its own, so that its room can be kept too */
  for (const e of [...blocks]) {
    const kids = [...e.childNodes], flat = n => n.nodeType === 3 || n.nodeType === 1 && inline(n);
    if (/flex|grid/.test(getComputedStyle(e).display) || !kids.some(n => n.nodeType === 1 && !flat(n))) continue;
    const run = []; for (const n of kids) { if (!flat(n)) break; run.push(n); }
    if (!run.some(n => tidy(n.textContent || ''))) continue;
    const line = document.createElement('x-line'); line.style.display = 'block'; e.prepend(line); line.append(...run); blocks.add(line);
  }
  const SNUG = 'nav a,button,.quiet>span,.steps li,.vyoma i,.build,.socials a,figcaption>span', WORDS = [['#simple>span', ['Explain it simply', 'Einfach erklären', 'Technical version', 'Fachversion']], ['#lang>span', ['Language', 'Sprache']],
    ['#pause', ['Pause', 'Play', 'Pause', 'Abspielen']], ['#beat>span', ['Play the milonga', 'Stop', 'Milonga abspielen', 'Stopp']]];
  let wasEasy = null, wide = 0;
  const reserve = () => {
    const now = [german, simple], all = [...blocks].filter(e => e.isConnected), size = () => all.map(e => { const r = e.getBoundingClientRect(); return [r.width, r.height]; });
    const flows = [...document.querySelectorAll('.story')]; for (const e of [...all, ...flows]) e.style.minWidth = e.style.minHeight = '';
    for (const [q, words] of WORDS) { const e = document.querySelector(q); if (!e) continue; const word = e.textContent; e.style.minWidth = ''; e.style.display = 'inline-block'; let most = 0;
      for (const s of words) { e.textContent = s; most = Math.max(most, e.getBoundingClientRect().width); } e.textContent = word; e.style.display = ''; if (most) e.style.minWidth = Math.ceil(most) + 'px'; }
    const snug = all.map(e => e.matches(SNUG));
    write(false, now[1]); const en = size(); write(true, now[1]); const de = size();
    all.forEach((e, i) => { if (snug[i] && en[i][0]) e.style.minWidth = Math.ceil(Math.max(en[i][0], de[i][0])) + 'px'; });
    /* widths first, since they decide where lines break */
    const tall = () => flows.map(e => e.getBoundingClientRect().height);
    const de2 = size(), deep = tall(); write(false, now[1]); const en2 = size(), high = tall();
    all.forEach((e, i) => { if (en2[i][1] && !e.matches('.story p')) e.style.minHeight = Math.max(en2[i][1], de2[i][1]) + 'px'; });
    /* running text keeps one gap between its paragraphs: the section as a whole keeps the room, not each paragraph */
    flows.forEach((e, i) => { if (high[i]) e.style.minHeight = Math.max(high[i], deep[i]) + 'px'; });
    write(...now);
  };
  const set = (de, easy) => {
    write(de, easy); root.classList.toggle('easy', easy);
    for (const [e, a, key] of labels) e.setAttribute(a, T(key));
    button.firstElementChild.textContent = de ? 'Sprache' : 'Language'; button.setAttribute('aria-label', de ? 'Sprache: Deutsch. Zu Englisch wechseln' : 'Language: English. Switch to German');
    plain.lastElementChild.textContent = easy ? de ? 'Fachversion' : 'Technical version' : de ? 'Einfach erklären' : 'Explain it simply';
    document.dispatchEvent(new Event('language')); if (easy !== wasEasy) { wasEasy = easy; reserve(); }
  };
  const ask = new URLSearchParams(location.search), kept = k => { try { return localStorage.getItem(k); } catch { return null; } };
  set((ask.get('lang') || kept('lang')) === 'de', (ask.get('simple') || kept('simple')) === '1');
  document.fonts?.ready.then(reserve);
  addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; reserve(); } });
  /* a tab or section that opens is measured before it is first shown */
  new MutationObserver(reserve).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden', 'open'] });
  const change = (de, easy) => {
    set(de, easy); try { localStorage.setItem('lang', root.lang); localStorage.setItem('simple', easy ? '1' : '0'); } catch {}
    const u = new URL(location); de ? u.searchParams.set('lang', 'de') : u.searchParams.delete('lang'); easy ? u.searchParams.set('simple', '1') : u.searchParams.delete('simple'); history.replaceState(null, '', u);
  };
  if (kept('simple') === '1') plain.classList.add('known');   // it has been used before: no more beckoning
  button.onclick = () => change(!german, simple);

  /* The simple version arrives in a wave of squares, like cores waking up. The words change while everything is covered. */
  let busy = false;
  plain.onclick = () => { plain.classList.add('known');
    if (busy) return;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return change(german, !simple);
    busy = true;
    const cv = document.createElement('canvas'), W = innerWidth, H = innerHeight, z = Math.min(2, devicePixelRatio || 1), size = Math.max(30, Math.min(52, W / 24)), r = plain.getBoundingClientRect(), cx = r.x + r.width / 2, cy = r.y + r.height / 2;
    cv.className = 'wave'; cv.setAttribute('aria-hidden', 'true'); cv.width = W * z; cv.height = H * z; document.body.append(cv);
    const g = cv.getContext('2d'), cells = [], far = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)), TONES = ['#1a2be0', '#1a2be0', '#1a2be0', '#2a3bea', '#5468ff', '#9aa7ff', '#131214'];
    for (let y = 0; y < H; y += size) for (let x = 0; x < W; x += size) cells.push([x, y, Math.min(1, Math.hypot(x + size / 2 - cx, y + size / 2 - cy) / far) * .8 + Math.random() * .2, Math.random() < .012 ? '#ff9d2e' : TONES[Math.random() * TONES.length | 0]]);
    const SPREAD = 480, GROW = 260, HOLD = 90, FULL = SPREAD + GROW, ease = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3;
    let start = null, turned = false;
    const step = now => {
      start ??= now; let t = now - start;
      if (!turned && t >= FULL) { t = FULL; start = now - FULL; }   /* never skip the moment when all is covered */
      g.setTransform(z, 0, 0, z, 0, 0); g.clearRect(0, 0, W, H);
      for (const [x, y, d, tone] of cells) {
        const k = t <= FULL ? ease((t - d * SPREAD) / GROW) : 1 - ease((t - FULL - HOLD - d * SPREAD) / GROW); if (k <= 0) continue;
        const w = (size + 1) * k, o = (size - w) / 2; g.fillStyle = tone; g.fillRect(x + o, y + o, w, w);
      }
      if (!turned && t >= FULL) { turned = true; change(german, !simple); }
      if (t < 2 * FULL + HOLD) requestAnimationFrame(step); else { cv.remove(); busy = false; }
    };
    requestAnimationFrame(step);
  };
}
