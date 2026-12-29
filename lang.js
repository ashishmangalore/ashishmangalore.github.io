/* English is in the page itself; this holds the German. Keys are the English texts exactly as they appear. To change a German line, edit the right-hand side. */
const GERMAN = {
  'Skip to content': 'Zum Inhalt springen',
  'Research': 'Forschung', 'Publications': 'Publikationen', 'Origins': 'Anfänge', 'Contact': 'Kontakt',
  'I co-design algorithms, compilers and event-driven chips for physical AI, so machines can plan, optimize and act in real time on very little energy.': 'Für Physical AI entwickle ich Algorithmen, Compiler und ereignis\u00adgesteuerte Chips als Einheit, damit Maschinen in Echtzeit und mit sehr wenig Energie planen, optimieren und handeln.',
  'See me as an event camera does': 'Eventkamera ausprobieren',
  'Five problems, one event-driven chip': 'Fünf Probleme, ein ereignisgesteuerter Chip',
  'In a spatial dataflow architecture, many small cores each keep their own memory, and work happens only where a message arrives. I shape algorithms, compilers and hardware around that idea.': 'In einer räumlichen Datenflussarchitektur hat jeder der vielen kleinen Kerne seinen eigenen Speicher, und gerechnet wird nur dort, wo eine Nachricht ankommt. An dieser Idee richte ich Algorithmen, Compiler und Hardware aus.',
  'Control': 'Regelung', 'Motion planning': 'Bewegungsplanung', 'Graph search': 'Graphensuche', 'Optimization': 'Optimierung', 'Compiler': 'Compiler',
  'The problem': 'Das Problem', 'The chip': 'Der Chip', 'Pause': 'Pause', 'Play': 'Abspielen',
  'My role': 'Meine Rolle',
  'Project lead and main developer, from concept to implementation.': 'Projektleitung und federführende Entwicklung, vom Konzept bis zur Umsetzung.',
  'Contributor.': 'Mitwirkung.',
  'Model predictive control': 'Modellprädiktive Regelung',
  'Every few milliseconds a robot re-plans its next moves within hard limits. Each column of cores holds one step of the future, and speaks only when its plan changes. Applied to humanoids, quadrupeds and quadrotors.': 'Alle paar Millisekunden plant ein Roboter seine nächsten Bewegungen neu, innerhalb fester Grenzen. Jede Spalte von Kernen steht für einen künftigen Schritt und meldet sich nur, wenn sich ihr Plan ändert. Angewandt auf Humanoide, Vierbeiner und Quadrokopter.',
  'lower energy-delay product than OSQP on laptop and embedded CPUs and a desktop GPU, solving in under 10 ms on Loihi 2.': 'niedrigeres Energie-Verzögerungs-Produkt als OSQP auf Laptop- und Embedded-CPUs sowie auf einer Desktop-GPU, bei Lösungszeiten unter 10 ms auf Loihi 2.',
  'Paper': 'Paper',
  '. Next: closing the loop on a physical robot. More soon.': '. Als Nächstes: der geschlossene Regelkreis auf einem echten Roboter. Bald mehr.',
  'Fast, collision-free motion for robots that work in tight, cluttered spaces. Current focus: AIMM, a mobile manipulator, at a workbench.': 'Schnelle, kollisionsfreie Bewegungen für Roboter, die in engen, vollgestellten Umgebungen arbeiten. Aktueller Schwerpunkt: AIMM, ein mobiler Manipulator, an einer Werkbank.',
  'Work in progress. More soon.': 'In Arbeit. Bald mehr.',
  'Finding the shortest route through large networks, and finding it again when the network changes. The problem sits beneath navigation, logistics and robot planning.': 'Den kürzesten Weg durch große Netzwerke finden und ihn neu bestimmen, wenn sich das Netzwerk ändert. Dieses Problem steckt in Navigation, Logistik und Roboterplanung.',
  'patent applications on shortest-path and graph search for event-driven hardware.': 'Patentanmeldungen zu kürzesten Wegen und zur Graphensuche auf ereignisgesteuerter Hardware.',
  'See patents': 'Zu den Patenten', '. More soon.': '. Bald mehr.',
  'Combinatorial optimization': 'Kombinatorische Optimierung',
  'Every variable is a core. It flips when its neighbours give it reason to, and only a flip sends a message. Cooling the noise settles the whole network.': 'Jede Variable ist ein Kern. Sie kippt, wenn ihre Nachbarn ihr einen Grund geben, und nur dieses Kippen löst eine Nachricht aus. Kühlt das Rauschen ab, kommt das ganze Netzwerk zur Ruhe.',
  'more energy efficient, at best, than two CPU solvers, with feasible solutions in as little as 1 ms. Preliminary.': 'energieeffizienter als zwei CPU-Solver, im besten Fall. Zulässige Lösungen gibt es schon nach 1 ms. Vorläufige Ergebnisse.',
  'Compilers for AI accelerators': 'Compiler für KI-Beschleuniger',
  'Moving data costs more than computing on it. So the compiler cuts a model into tiles, one per core, and places the ones that talk to each other side by side.': 'Daten zu bewegen kostet mehr, als mit ihnen zu rechnen. Deshalb zerlegt der Compiler ein Modell in Kacheln, eine pro Kern, und platziert diejenigen nebeneinander, die miteinander kommunizieren.',
  'Co-developer: backend dialect development, profiling, and integrating robotics kernels into the compiler’s library, with input on its organization and on automatic optimization.': 'Mitentwicklung: Backend-Dialekte, Profiling und Integration von Robotik-Kerneln in die Compiler-Bibliothek, dazu Beiträge zu deren Aufbau und zur automatischen Optimierung.',
  'with OpenVINO and StableHLO, for the Loihi SDK: taking AI models from their framework down to individual cores.': 'mit OpenVINO und StableHLO, für das Loihi SDK, um KI-Modelle vom Framework bis auf die einzelnen Kerne zu bringen.',
  'Simplified illustrations, not recordings of a chip.': 'Vereinfachte Darstellungen, keine Aufzeichnungen eines Chips.',
  'Replay the scan': 'Scan wiederholen',
  'Where it started': 'Wo es begann',
  'My early research, in 2018 and 2019, was on event cameras. They have no frames: each pixel speaks only when the light on it changes. I have since moved from the sensor to the processor, but the idea stayed with me. Compute only when something changes.': 'In meiner frühen Forschung, 2018 und 2019, ging es um Eventkameras. Sie kennen keine Einzelbilder: Jedes Pixel meldet sich nur, wenn sich das Licht darauf ändert. Inzwischen bin ich vom Sensor zum Prozessor gewechselt, aber die Idee ist geblieben. Nur rechnen, wenn sich etwas ändert.',
  'Here, moving fringes of light bend over a hand. Only the pixels that see a change speak, and their timing alone reveals its shape. The work became': 'Hier biegen sich wandernde Lichtstreifen über eine Hand. Nur die Pixel, die eine Änderung sehen, melden sich, und allein deren Timing verrät die Form der Hand. Daraus entstand',
  ', published in 2020.': ', erschienen 2020.',
  'A real recording, with the instruments drawn in and depth uncalibrated. Drag to turn it.': 'Eine echte Aufnahme, Geräte dazugezeichnet, Tiefe unkalibriert. Zum Drehen ziehen.', 'event camera': 'Eventkamera', 'projector': 'Projektor', 'Events': 'Events', 'Phase': 'Phase', 'Depth': 'Tiefe',
  'Even earlier, planes and drones': 'Noch früher: Flugzeuge und Drohnen', 'Project Vyoma, my college aerodesign team': 'Project Vyoma, mein Flugzeugbau-Team an der Hochschule', 'See photos': 'Fotos ansehen',
  'From 2013 to 2016 we built drones and planes, broke plenty of both, and worked on making them fly themselves. I later led the avionics, and worked on the feasibility study and early design of the solar plane.': 'Von 2013 bis 2016 haben wir Drohnen und Flugzeuge gebaut, etliche davon zu Bruch geflogen und daran gearbeitet, dass sie von selbst fliegen. Später leitete ich die Avionik und arbeitete an der Machbarkeitsstudie und am frühen Entwurf des Solarflugzeugs.',
  'The solar plane': 'Das Solarflugzeug', 'A fixed-wing on the runway': 'Ein Starrflügler auf der Startbahn', 'A camera quadrotor': 'Ein Quadrokopter mit Kamera',
  'Patents': 'Patente', 'Speaking': 'Vorträge', 'Background': 'Werdegang',
  'arXiv preprint': 'arXiv-Preprint', 'IEEE Engineering in Medicine and Biology Conference. *Equal contribution': 'IEEE Engineering in Medicine and Biology Conference. *Zu gleichen Teilen beigetragen', 'Code': 'Code',
  'Granted.': 'Erteilt.', 'Application US 19/548,192': 'Anmeldung US 19/548,192', 'Application US 18/791,687': 'Anmeldung US 18/791,687', 'Application US 18/346,966': 'Anmeldung US 18/346,966',
  'Invited speaker and panelist, industry panel. IEEE ICRA, Vienna': 'Eingeladener Vortrag und Podiumsdiskussion, Industriepanel. IEEE ICRA, Wien', 'Hardware for AI, TUM Venture Labs, Munich': 'Hardware for AI, TUM Venture Labs, München', 'Invited speaker, SPCOM': 'Eingeladener Vortrag, SPCOM',
  '2022 to now': 'seit 2022', '2021 to now': 'seit 2021', '2019 to 2022': '2019 bis 2022', '2018 to 2019': '2018 bis 2019', '2016 to 2018': '2016 bis 2018', '2013 to 2016': '2013 bis 2016', '2012 to 2016': '2012 bis 2016', '2020 to 2021': '2020 bis 2021',
  'Doctoral candidate, computer science': 'Promotion, Informatik', 'Technical University of Munich, with Prof. Alin Albu-Schäffer and the German Aerospace Center (DLR)': 'Technische Universität München, bei Prof. Alin Albu-Schäffer und dem Deutschen Zentrum für Luft- und Raumfahrt (DLR)',
  'AI research scientist and engineer': 'KI-Forschung und -Entwicklung', 'Intel, Munich. Algorithms, compilers and co-design for neuromorphic architectures': 'Intel, München. Algorithmen, Compiler und Co-Design für neuromorphe Architekturen',
  'Visiting researcher, neural circuit plasticity': 'Gastaufenthalt in der Forschung, Plastizität neuronaler Schaltkreise', 'Max Planck Institute for Brain Research, Frankfurt, with Prof. Julijana Gjorgjieva': 'Max-Planck-Institut für Hirnforschung, Frankfurt, bei Prof. Julijana Gjorgjieva',
  'MSc Neuroengineering, with honours': 'MSc Neuroengineering, mit Auszeichnung', 'Technical University of Munich': 'Technische Universität München',
  'Researcher, event-based 3D vision': 'Forschung, ereignisbasiertes 3D-Sehen', 'Indian Institute of Science, Bengaluru, with Prof. Chandra Sekhar Seelamantula, Department of Electrical Engineering': 'Indian Institute of Science, Bengaluru, bei Prof. Chandra Sekhar Seelamantula, Department of Electrical Engineering',
  'Associate software engineer': 'Softwareentwicklung', 'Avionics lead, Project Vyoma': 'Leitung Avionik, Project Vyoma', 'Student aerodesign team, R.V. College of Engineering.': 'Studentisches Flugzeugbau-Team, R.V. College of Engineering.', 'See the planes': 'Zu den Flugzeugen',
  'BE Electrical and Electronics Engineering': 'BE Elektrotechnik und Elektronik', 'Deutschlandstipendium, TU Munich': 'Deutschlandstipendium, TU München', 'First place, IEEE Brain prize, BR41N.IO brain-computer interface hackathon': 'Erster Platz, IEEE-Brain-Preis, BR41N.IO-Hackathon für Gehirn-Computer-Schnittstellen',
  'Where it’s going': 'Wohin es geht',
  'is Sanskrit for a house of machines. My dream is a workshop where anyone can draw a machine and watch it come to life: designed, simulated, taught to move and built. Anyone could design and prototype its parts too, from motors to circuits and chips. Specialized fabs would make what a workshop cannot.': 'ist Sanskrit für ein Haus der Maschinen. Mein Traum ist eine Werkstatt, in der jeder Mensch eine Maschine zeichnen und zusehen kann, wie sie lebendig wird: entworfen, simuliert, trainiert und gebaut. Auch ihre Teile könnten alle selbst entwerfen und als Prototyp bauen, von Motoren über Schaltungen bis zu Chips. Was die Werkstatt nicht schafft, würden spezialisierte Fabriken fertigen.',
  'I want to build it with curious people from every field, and have a lot of fun along the way. If that sounds like you, come and join me.': 'Ich möchte diese Werkstatt mit neugierigen Menschen aus allen Fachrichtungen aufbauen und dabei viel Spaß haben. Klingt das nach Ihnen? Dann machen Sie mit.',
  'Build with me': 'Mitbauen',
  'Hi Ashish, I’d like to build with you. I’m curious about ': 'Hallo Ashish, ich möchte mitbauen. Mich interessiert ',
  'It will have a home of its own, linked from here.': 'Yantraalaya bekommt eine eigene Seite, die hier verlinkt wird.',
  'Building machines that think at the edge? Let’s talk.': 'Sie bauen Maschinen, die vor Ort denken? Sprechen wir.',
  'Write to me in English,': 'Schreiben Sie mir auf Englisch,', 'or': 'oder',
  'Away from the chip: tango, poetry and drums. All three are about when to stay silent.': 'Abseits des Chips: Tango, Lyrik und Trommeln. Bei allen dreien kommt es darauf an, wann man schweigt.',
  'Name': 'Name', 'Your email': 'Ihre E-Mail', 'Message': 'Nachricht', 'Leave empty': 'Leer lassen',
  'Your name, email address and message reach me through the form service Web3Forms. I use them only to reply.': 'Ihr Name, Ihre E-Mail-Adresse und Ihre Nachricht erreichen mich über den Formulardienst Web3Forms. Ich verwende sie nur, um zu antworten.',
  'Send message': 'Nachricht senden', 'Munich, Germany': 'München, Deutschland',
  'My testbed is Loihi 2, Intel’s neuromorphic research chip. The questions reach further. Where should memory live, what is worth sending, and when is it better to stay silent? They matter for any machine that has to think on little energy.': 'Meine Testplattform ist Loihi 2, Intels neuromorpher Forschungschip. Die Fragen reichen weiter. Wo soll der Speicher liegen, was ist es wert, gesendet zu werden, und wann schweigt man besser? Sie stellen sich bei jeder Maschine, die mit wenig Energie denken muss.',
  'A small drawing of a chip in points of light, a few of its cores lighting up': 'Eine kleine Zeichnung eines Chips aus Lichtpunkten, einige seiner Kerne leuchten auf',
  /* the brain */
  'My master’s at TU Munich, from 2019 to 2022, ran from neurons to circuits to robots: how the brain computes, how to record it, how to design electronics inspired by it, and the optimization and learning that turn signals into movement.': 'Mein Masterstudium an der TU München, von 2019 bis 2022, reichte von Nervenzellen über Schaltungen bis zu Robotern: wie das Gehirn rechnet, wie man seine Signale misst, wie man davon inspirierte Elektronik entwirft und wie aus Signalen durch Optimierung und Lernen Bewegung wird.',
  'Two friends, each at home. When both are stressed the lamp turns blue, when both relax it turns purple, and in between it stays white.': 'Zwei Freunde, jeder bei sich zu Hause. Sind beide gestresst, leuchtet die Lampe blau; sind beide entspannt, leuchtet sie violett. Dazwischen bleibt sie weiß.',
  'Two heads drawn in points of light send their brain waves to a lamp between them, which changes colour with their moods': 'Zwei Köpfe aus Lichtpunkten senden ihre Hirnströme an eine Lampe zwischen ihnen, die mit ihrer Stimmung die Farbe wechselt',
  'VibeLight, the lamp we built in 2020, beside the live EEG': 'VibeLight, unsere Lampe von 2020, neben dem Live-EEG',
  'stressed': 'gestresst',
  'relaxed': 'entspannt',
  'The same signal reaches the same small circuit, before and after it has learned its connections. Afterwards the signal quiets the noise. Each line is one trial of a simplified simulation.': 'Dasselbe Signal erreicht denselben kleinen Schaltkreis, bevor und nachdem er seine Verbindungen gelernt hat. Danach dämpft das Signal das Rauschen. Jede Linie ist ein Durchlauf einer vereinfachten Simulation.',
  'Two small circuits of excitatory and inhibitory cells, before and after learning, with their activity over several trials. Only after learning do the trials come together when a signal arrives.': 'Zwei kleine Schaltkreise aus erregenden und hemmenden Zellen, vor und nach dem Lernen, mit ihrer Aktivität in mehreren Durchläufen. Erst nach dem Lernen rücken die Durchläufe zusammen, wenn ein Signal eintrifft.',
  'before learning': 'vor dem Lernen',
  'after learning': 'nach dem Lernen',
  'signal': 'Signal',
  'excite': 'erregen',
  'inhibit': 'hemmen',
  'In 2020, when friends could meet only on screens, five of us built VibeLight in under 24 hours: a lamp that glows with the mood of the people you miss, read from their EEG and sent over the network. In offline tests it told relaxed from stressed with 70 to 90 percent accuracy; live, it was rougher. It won first place, the IEEE Brain prize, at the BR41N.IO hackathon.': '2020, als Freunde sich nur über Bildschirme sehen konnten, bauten wir zu fünft in weniger als 24 Stunden VibeLight: eine Lampe, deren Farbe die Stimmung der Menschen zeigt, die man vermisst. Diese Stimmung wird aus dem EEG gelesen und über das Netzwerk übertragen. In Offline-Tests unterschied VibeLight mit 70 bis 90 Prozent Genauigkeit zwischen entspannt und gestresst, live lief es holpriger. Dafür gab es beim BR41N.IO-Hackathon den ersten Platz, den IEEE-Brain-Preis.',
  'For VibeLight, a lamp that shows a friend’s mood from their brain signals': 'Für VibeLight, eine Lampe, die anhand der Hirnsignale zeigt, wie es einem Freund geht',
  'A desk lamp glowing blue beside a screen of live EEG signals': 'Eine blau leuchtende Schreibtischlampe neben einem Bildschirm mit EEG-Signalen in Echtzeit',
  'The same lamp glowing white': 'Dieselbe Lampe, weiß leuchtend',
  'The same lamp glowing purple': 'Dieselbe Lampe, violett leuchtend',
  'Then, the brain itself': 'Dann das Gehirn selbst',
  'Neuroengineering and brain-computer interfaces': 'Neuroengineering und Gehirn-Computer-Schnittstellen',
  'Read more': 'Mehr lesen',
  'See the brain work': 'Zur Arbeit am Gehirn',
  'Technical University of Munich. Thesis: Quadratic Programming on Neuromorphic Systems.': 'Technische Universität München. Masterarbeit: Quadratic Programming on Neuromorphic Systems.',
  'My own work there was on brain-computer interfaces. With colleagues I studied how the brain responds when an exoskeleton moves the wrong way. A mobile EEG headset could pick up that response when people watched the exoskeleton. When they wore it, the results stayed inconclusive. It became': 'Ich selbst arbeitete dort an Gehirn-Computer-Schnittstellen. Gemeinsam mit anderen untersuchte ich, wie das Gehirn reagiert, wenn sich ein Exoskelett falsch bewegt. Ein mobiles EEG-Headset konnte diese Reaktion erfassen, wenn man dem Exoskelett zusah. Trug man es selbst, blieben die Ergebnisse uneindeutig. Daraus entstand',
  'a comparative pilot study on error-related potentials': 'eine vergleichende Pilotstudie zu fehlerbezogenen Potentialen',
  ', published in 2021.': ', erschienen 2021.',
  'At the Max Planck Institute for Brain Research I modelled how a small circuit of the cortex can learn its own connections and still stay stable and quiet the noise. I also joined a TU Munich lab project for the Cybathlon, where people with disabilities compete using assistive technology.': 'Am Max-Planck-Institut für Hirnforschung modellierte ich, wie ein kleiner Schaltkreis der Großhirnrinde seine Verbindungen selbst lernen und dabei stabil bleiben und Rauschen dämpfen kann. Außerdem arbeitete ich an der TU München in einem Praktikumsprojekt für den Cybathlon mit, bei dem Menschen mit Behinderungen mit technischen Assistenzsystemen antreten.',
  'My 2020 report for Max Planck ended with a proposal: put circuits like these on neuromorphic chips. My master’s thesis, Quadratic Programming on Neuromorphic Systems, took me from the brain to the chip, and I stayed.': 'Mein Bericht für Max Planck endete 2020 mit einem Vorschlag: solche Schaltkreise auf neuromorphe Chips zu bringen. Meine Masterarbeit, Quadratic Programming on Neuromorphic Systems, führte mich vom Gehirn zum Chip, und dort bin ich geblieben.',
  'The arrow is the command. When the exoskeleton moves the other way, in orange, the brain notices and the waves swing. An illustration, not a recording.': 'Der Pfeil ist der Befehl. Bewegt sich das Exoskelett in die andere Richtung (orange), bemerkt das Gehirn es, und die Wellen schlagen aus. Eine Darstellung, keine Aufzeichnung.',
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
  'Yantraalaya: a letter Y made of robot joints, under a roof': 'Yantraalaya: ein Y aus Robotergelenken unter einem Dach', 'Dance a milonga': 'Milonga tanzen', 'Take a rest': 'Ausruhen', 'Step': 'Schritt', 'The rhythm, in eight steps': 'Der Rhythmus in acht Schritten',
  'With sound. Tap a dot to turn a silence into a beat, or a beat into a silence. The drums can be struck too.': 'Mit Ton. Tippen Sie auf einen Punkt, um aus einer Pause einen Schlag zu machen oder umgekehrt. Auch die Trommeln können Sie anschlagen.',
  'A small drum kit in points of light. Each drum lights up when it is struck.': 'Ein kleines Schlagzeug aus Lichtpunkten. Jede Trommel leuchtet auf, wenn sie angeschlagen wird.',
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
  'I co-design algorithms, compilers and event-driven chips for physical AI, so machines can plan, optimize and act in real time on very little energy.': ['I help robots think fast without using much energy. To do that, I design the chip and the software that runs on it together, so each suits the other.', 'Ich helfe Robotern, schnell zu denken und dabei wenig Energie zu verbrauchen. Dafür entwickle ich den Chip und seine Software gemeinsam, damit beide zueinander passen.'],
  'See me as an event camera does': ['See me through a special camera', 'Spezialkamera ausprobieren'],
  'Five problems, one event-driven chip': ['Five puzzles, one brain-inspired chip', 'Fünf Rätsel, ein Chip nach dem Vorbild des Gehirns'],
  'In a spatial dataflow architecture, many small cores each keep their own memory, and work happens only where a message arrives. I shape algorithms, compilers and hardware around that idea.': ['Picture a room full of helpers, each with their own notebook. Nobody works until someone passes them a note. A chip built this way saves a great deal of energy, because most of it is resting.', 'Stellen Sie sich einen Raum voller Helfer vor, alle mit eigenem Notizbuch. Niemand arbeitet, bis ein Zettel ankommt. Ein Chip nach diesem Prinzip spart viel Energie, denn der größte Teil davon ruht.'],
  'Control': ['Moving well', 'Gut bewegen'], 'Motion planning': ['Reaching safely', 'Sicher greifen'], 'Graph search': ['Finding the way', 'Wege finden'], 'Optimization': ['Choosing best', 'Gut wählen'], 'Compiler': ['Translating', 'Übersetzen'],
  'The problem': ['The puzzle', 'Das Rätsel'], 'The chip': ['The chip: each square is a helper', 'Der Chip: jedes Quadrat ist ein Helfer'],
  'Project lead and main developer, from concept to implementation.': ['I had the idea, led the project and built most of it.', 'Ich hatte die Idee, habe das Projekt geleitet und das meiste davon umgesetzt.'],
  'Contributor.': ['I was part of the team.', 'Ich war Teil des Teams.'],
  'Model predictive control': ['Thinking a few steps ahead', 'Ein paar Schritte vorausdenken'],
  'Every few milliseconds a robot re-plans its next moves within hard limits. Each column of cores holds one step of the future, and speaks only when its plan changes. Applied to humanoids, quadrupeds and quadrotors.': ['When you cross a busy street, you keep adjusting your next few steps. A robot does the same, hundreds of times a second, without ever asking too much of its motors. It works for robots on two legs, on four, and in the air.', 'Wer über eine belebte Straße geht, passt ständig die nächsten Schritte an. Ein Roboter macht das genauso, Hunderte Male pro Sekunde, ohne seine Motoren zu überfordern. Das funktioniert auf zwei Beinen, auf vier und in der Luft.'],
  'lower energy-delay product than OSQP on laptop and embedded CPUs and a desktop GPU, solving in under 10 ms on Loihi 2.': ['better than standard software on ordinary chips, when energy and waiting time are multiplied together. A new plan takes less than a hundredth of a second.', 'besser als Standardsoftware auf gewöhnlichen Chips, wenn man Energie und Wartezeit multipliziert. Ein neuer Plan dauert weniger als eine Hundertstelsekunde.'],
  '. Next: closing the loop on a physical robot. More soon.': ['. Next: trying it on a real robot. More soon.', '. Als Nächstes: der Versuch auf einem echten Roboter. Bald mehr.'],
  'Fast, collision-free motion for robots that work in tight, cluttered spaces. Current focus: AIMM, a mobile manipulator, at a workbench.': ['Reaching for a cup on a crowded table without knocking anything over is easy for you and hard for a robot. I work on making it quick and safe, here for a robot arm on wheels at a workbench.', 'Auf einem vollen Tisch nach einer Tasse greifen, ohne etwas umzustoßen: für Sie leicht, für einen Roboter schwer. Ich arbeite daran, dass es schnell und sicher gelingt, hier bei einem Roboterarm auf Rädern an einer Werkbank.'],
  'Finding the shortest route through large networks, and finding it again when the network changes. The problem sits beneath navigation, logistics and robot planning.': ['It is what your phone does when it finds the quickest way home, and finds another when a road is closed. Parcels and robots need the same answer, often on far bigger maps.', 'Das macht Ihr Handy, wenn es den schnellsten Heimweg sucht und bei einer gesperrten Straße einen neuen findet. Pakete und Roboter brauchen dieselbe Antwort, oft auf viel größeren Karten.'],
  'patent applications on shortest-path and graph search for event-driven hardware.': ['patent applications on finding the way with this kind of chip.', 'Patentanmeldungen zur Wegsuche mit dieser Art von Chip.'],
  'Combinatorial optimization': ['Too many choices to try them all', 'Zu viele Möglichkeiten, um alle zu testen'],
  'Every variable is a core. It flips when its neighbours give it reason to, and only a flip sends a message. Cooling the noise settles the whole network.': ['Think of seating wedding guests so that nobody sits beside someone they dislike. Every guest changes seats when the neighbours give them a reason. At first there is a lot of shuffling, then the room settles.', 'Denken Sie an die Sitzordnung einer Hochzeit, bei der niemand neben jemandem sitzen soll, den er nicht mag. Jeder Gast wechselt den Platz, wenn die Nachbarn ihm einen Grund geben. Erst herrscht viel Bewegung, dann kommt der Saal zur Ruhe.'],
  'more energy efficient, at best, than two CPU solvers, with feasible solutions in as little as 1 ms. Preliminary.': ['more energy efficient, at best, than two programs on an ordinary chip, with a usable answer in as little as a thousandth of a second. Early results.', 'energieeffizienter als zwei Programme auf einem gewöhnlichen Chip, im besten Fall. Eine brauchbare Antwort gibt es schon nach einer Tausendstelsekunde. Erste Ergebnisse.'],
  'Compilers for AI accelerators': ['A translator between AI and chip', 'Ein Übersetzer zwischen KI und Chip'],
  'Moving data costs more than computing on it. So the compiler cuts a model into tiles, one per core, and places the ones that talk to each other side by side.': ['In a big kitchen, most time is lost carrying things around. So you split the recipe among the cooks, and let those who hand things to each other stand side by side. A compiler does this with an AI model on a chip.', 'In einer großen Küche geht die meiste Zeit beim Hin- und Hertragen verloren. Also teilt man das Rezept unter den Köchen auf, und wer dem anderen etwas reicht, steht direkt neben ihm. Genau das macht ein Compiler mit einem KI-Modell auf einem Chip.'],
  'Co-developer: backend dialect development, profiling, and integrating robotics kernels into the compiler’s library, with input on its organization and on automatic optimization.': ['I help build the part closest to the chip, measure where time is lost, and add ready-made building blocks for robots.', 'Ich entwickle den Teil mit, der dem Chip am nächsten ist, messe, wo Zeit verloren geht, und ergänze fertige Bausteine für Roboter.'],
  'with OpenVINO and StableHLO, for the Loihi SDK: taking AI models from their framework down to individual cores.': ['is an open toolkit for building such translators. We use it to bring AI models onto Loihi, Intel’s brain-inspired chip.', 'ist ein offener Baukasten für solche Übersetzer. Damit bringen wir KI-Modelle auf Loihi, Intels Chip nach dem Vorbild des Gehirns.'],
  'Simplified illustrations, not recordings of a chip.': ['These are drawings to show the idea, not recordings of a real chip.', 'Diese Bilder veranschaulichen die Idee und sind keine Aufzeichnungen eines echten Chips.'],
  'My early research, in 2018 and 2019, was on event cameras. They have no frames: each pixel speaks only when the light on it changes. I have since moved from the sensor to the processor, but the idea stayed with me. Compute only when something changes.': ['In 2018 and 2019 I worked with an unusual camera. It takes no pictures. Each tiny dot in it reports only when the light changes, much as you notice a bird the moment it moves. Today I work on chips, but the idea stayed with me: do something only when something changes.', '2018 und 2019 habe ich mit einer ungewöhnlichen Kamera gearbeitet. Sie macht keine Bilder. Jeder winzige Punkt darin meldet sich nur, wenn sich das Licht ändert, so wie man einen Vogel bemerkt, sobald er sich bewegt. Heute arbeite ich an Chips, aber die Idee ist geblieben: nur etwas tun, wenn sich etwas ändert.'],
  'Here, moving fringes of light bend over a hand. Only the pixels that see a change speak, and their timing alone reveals its shape. The work became': ['Here, stripes of light glide over a hand. Only the dots that see a change speak up, and when they do so reveals its shape. The work became', 'Hier gleiten Lichtstreifen über eine Hand. Nur die Punkte, die eine Änderung sehen, melden sich, und der Zeitpunkt verrät die Form der Hand. Daraus entstand'],
  'Events': ['Flashes', 'Blitze'], 'Phase': ['Timing', 'Zeitpunkt'], 'Depth': ['Shape', 'Form'],
  'A real recording, with the instruments drawn in and depth uncalibrated. Drag to turn it.': ['A real recording, with the projector and the camera drawn in. Drag to turn it.', 'Eine echte Aufnahme, Projektor und Kamera sind dazugezeichnet. Zum Drehen ziehen.'],
  'event camera': ['special camera', 'Spezialkamera'],
  'Neuroengineering and brain-computer interfaces': ['Connecting brains and machines', 'Gehirn und Maschine verbinden'],
  'My own work there was on brain-computer interfaces. With colleagues I studied how the brain responds when an exoskeleton moves the wrong way. A mobile EEG headset could pick up that response when people watched the exoskeleton. When they wore it, the results stayed inconclusive. It became': ['My own work was on ways for brains and machines to understand each other. When something goes wrong, the brain reacts within a fraction of a second. With colleagues I found that a light headset can pick up that reaction when someone watches a robotic arm brace move the wrong way. One day, a machine could use it to correct itself. It became', 'Ich selbst arbeitete daran, dass Gehirn und Maschine einander verstehen. Wenn etwas schiefgeht, reagiert das Gehirn im Bruchteil einer Sekunde. Gemeinsam mit anderen fand ich heraus, dass ein leichtes Headset diese Reaktion erfassen kann, wenn jemand zusieht, wie sich eine Roboterschiene für den Arm falsch bewegt. Eines Tages könnte sich eine Maschine damit selbst korrigieren. Daraus entstand'],
  'At the Max Planck Institute for Brain Research I modelled how a small circuit of the cortex can learn its own connections and still stay stable and quiet the noise. I also joined a TU Munich lab project for the Cybathlon, where people with disabilities compete using assistive technology.': ['At the Max Planck Institute for Brain Research I used computer models to ask how a small piece of the brain can teach itself without getting out of control. I also joined a project for the Cybathlon, where people with disabilities compete using assistive technology.', 'Am Max-Planck-Institut für Hirnforschung ging ich mit Computermodellen der Frage nach, wie ein kleines Stück Gehirn sich selbst etwas beibringen kann, ohne außer Kontrolle zu geraten. Außerdem arbeitete ich an einem Projekt für den Cybathlon mit, bei dem Menschen mit Behinderungen mit technischen Hilfsmitteln antreten.'],
  'My 2020 report for Max Planck ended with a proposal: put circuits like these on neuromorphic chips. My master’s thesis, Quadratic Programming on Neuromorphic Systems, took me from the brain to the chip, and I stayed.': ['In 2020 I ended my Max Planck report with a suggestion: build chips that work like these brain circuits. For my master’s thesis I got to work on such a chip, and I never left.', '2020 schloss ich meinen Bericht für Max Planck mit einem Vorschlag: Chips zu bauen, die wie diese Schaltkreise im Gehirn arbeiten. In meiner Masterarbeit durfte ich an einem solchen Chip forschen, und dabei ist es geblieben.'],
  'In 2020, when friends could meet only on screens, five of us built VibeLight in under 24 hours: a lamp that glows with the mood of the people you miss, read from their EEG and sent over the network. In offline tests it told relaxed from stressed with 70 to 90 percent accuracy; live, it was rougher. It won first place, the IEEE Brain prize, at the BR41N.IO hackathon.': ['In 2020, when friends could meet only on screens, five of us built VibeLight in under 24 hours: a lamp that shows how the people you miss are feeling. A cap reads their brain signals, a computer guesses whether they are relaxed or stressed, and your lamp changes colour. It won first place at a contest for connecting brains and computers.', '2020, als Freunde sich nur über Bildschirme sehen konnten, bauten wir zu fünft in weniger als 24 Stunden VibeLight: eine Lampe, die zeigt, wie es den Menschen geht, die man vermisst. Eine Kappe misst ihre Hirnsignale, ein Computer schätzt, ob sie entspannt oder gestresst sind, und die Lampe wechselt die Farbe. Dafür gab es den ersten Platz bei einem Wettbewerb, der Gehirn und Computer verbindet.'],
  'The same signal reaches the same small circuit, before and after it has learned its connections. Afterwards the signal quiets the noise. Each line is one trial of a simplified simulation.': ['The same message reaches the same bit of brain twice. Before it has learned, every try comes out differently. After it has learned, the message calms it down and the tries agree. A simplified simulation.', 'Dieselbe Nachricht erreicht dasselbe Stückchen Gehirn zweimal. Bevor es gelernt hat, fällt jeder Versuch anders aus. Danach wirkt die Nachricht beruhigend, und die Versuche stimmen überein. Eine vereinfachte Simulation.'],
  'excite': ['speed up', 'anregen'], 'inhibit': ['slow down', 'bremsen'], 'signal': ['message', 'Nachricht'],
  'My testbed is Loihi 2, Intel’s neuromorphic research chip. The questions reach further. Where should memory live, what is worth sending, and when is it better to stay silent? They matter for any machine that has to think on little energy.': ['I try these ideas out on Loihi 2, an experimental Intel chip inspired by the brain. The ideas themselves are meant for any machine that has to think quickly on little energy.', 'Ich erprobe diese Ideen auf Loihi 2, einem experimentellen Chip von Intel nach dem Vorbild des Gehirns. Gedacht sind sie für jede Maschine, die schnell und mit wenig Energie denken muss.'],
  'My master’s at TU Munich, from 2019 to 2022, ran from neurons to circuits to robots: how the brain computes, how to record it, how to design electronics inspired by it, and the optimization and learning that turn signals into movement.': ['For my master’s at TU Munich, from 2019 to 2022, I studied how the brain works, how to listen to it, and how to build electronics and robots that borrow its tricks.', 'In meinem Masterstudium an der TU München, von 2019 bis 2022, lernte ich, wie das Gehirn arbeitet, wie man ihm zuhört und wie man Elektronik und Roboter baut, die sich etwas von ihm abschauen.'],
  'Project Vyoma, my college aerodesign team': ['Project Vyoma, the student team I built aircraft with', 'Project Vyoma, mein studentisches Team für Flugzeugbau'],
  'From 2013 to 2016 we built drones and planes, broke plenty of both, and worked on making them fly themselves. I later led the avionics, and worked on the feasibility study and early design of the solar plane.': ['From 2013 to 2016 we built drones and planes, broke plenty of both, and worked on making them fly themselves. I later led the work on their electronics, and helped plan a plane that runs on sunlight.', 'Von 2013 bis 2016 haben wir Drohnen und Flugzeuge gebaut, etliche davon zu Bruch geflogen und daran gearbeitet, dass sie von selbst fliegen. Später leitete ich die Arbeit an der Elektronik und half bei der Planung eines Flugzeugs, das mit Sonnenlicht fliegt.'],
  'Intel, Munich. Algorithms, compilers and co-design for neuromorphic architectures': ['Intel, Munich. Brain-inspired chips and the software that runs on them', 'Intel, München. Chips nach dem Vorbild des Gehirns und ihre Software'],
  'Visiting researcher, neural circuit plasticity': ['Visiting researcher: how connections in the brain change', 'Gastaufenthalt in der Forschung: wie sich Verbindungen im Gehirn verändern'],
  'Researcher, event-based 3D vision': ['Researcher: seeing in 3D with a new kind of camera', 'Forschung: räumliches Sehen mit einer neuen Art von Kamera'],
  'Avionics lead, Project Vyoma': ['Head of flight electronics, Project Vyoma', 'Leitung Flugelektronik, Project Vyoma'],
  'First place, IEEE Brain prize, BR41N.IO brain-computer interface hackathon': ['First place at BR41N.IO, a contest for controlling computers with the brain', 'Erster Platz bei BR41N.IO, einem Wettbewerb zur Steuerung von Computern mit dem Gehirn'],
  'Building machines that think at the edge? Let’s talk.': ['Curious, or building something? Let’s talk.', 'Neugierig? Oder bauen Sie selbst etwas? Sprechen wir.'],
  'target': ['goal', 'Ziel'], 'conflicts, falling': ['unhappy guests', 'unzufriedene Gäste']
};
let german = false, simple = false;
const T = s => simple && SIMPLE[s] ? SIMPLE[s][+german] : german && GERMAN[s] || s;
{
  const root = document.documentElement, button = document.getElementById('lang'), plain = document.getElementById('simple'), texts = [], labels = [], tidy = s => s.replace(/[ \u00a0\n\t]+/g, ' ').trim();
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) { const n = walk.currentNode, p = n.parentElement; if (tidy(n.data) && !p.closest('script,style,#lang,#simple,#pause,#beat,#said,.tongues [lang]')) texts.push([n, n.data, tidy(n.data)]); }
  for (const e of document.querySelectorAll('[aria-label],[alt]')) for (const a of ['aria-label', 'alt']) if (e.getAttribute(a) && e !== button) labels.push([e, a, e.getAttribute(a)]);
  const write = (de, easy) => {
    german = de; simple = easy; root.lang = de ? 'de' : 'en';
    for (const [n, whole, key] of texts) n.data = T(key) !== key ? whole.match(/^\s*/)[0] + T(key) + whole.match(/\s*$/)[0] : whole;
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
  const SNUG = 'nav a,button,#see>span,.steps li,.vyoma i,.build,.socials a,figcaption>span', WORDS = [['#simple>span', ['Explain it simply', 'Einfach erklären', 'Technical version', 'Fachversion']], ['#lang>span', ['Language', 'Sprache']],
    ['#pause', ['Pause', 'Play', 'Pause', 'Abspielen']], ['#beat>span', ['Dance a milonga', 'Take a rest', 'Milonga tanzen', 'Ausruhen']]];
  let wasEasy = null, wide = 0;
  const reserve = () => {
    const now = [german, simple], all = [...blocks].filter(e => e.isConnected), size = () => all.map(e => { const r = e.getBoundingClientRect(); return [r.width, r.height]; });
    for (const e of all) e.style.minWidth = e.style.minHeight = '';
    for (const [q, words] of WORDS) { const e = document.querySelector(q); if (!e) continue; const word = e.textContent; e.style.minWidth = ''; e.style.display = 'inline-block'; let most = 0;
      for (const s of words) { e.textContent = s; most = Math.max(most, e.getBoundingClientRect().width); } e.textContent = word; e.style.display = ''; if (most) e.style.minWidth = Math.ceil(most) + 'px'; }
    const snug = all.map(e => e.matches(SNUG));
    write(false, now[1]); const en = size(); write(true, now[1]); const de = size();
    all.forEach((e, i) => { if (snug[i] && en[i][0]) e.style.minWidth = Math.ceil(Math.max(en[i][0], de[i][0])) + 'px'; });
    /* widths first, since they decide where lines break */
    const de2 = size(); write(false, now[1]); const en2 = size();
    all.forEach((e, i) => { if (en2[i][1]) e.style.minHeight = Math.max(en2[i][1], de2[i][1]) + 'px'; });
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
