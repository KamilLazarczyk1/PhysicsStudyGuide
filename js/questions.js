/* Physics Study Guide — quiz question bank.
   Auto-generated from questions.json. Loaded as a <script> so the quiz
   works directly from file:// (no fetch / CORS needed). */
window.QUIZ_QUESTIONS = [
 {
  "id": "f-001",
  "cat": "foundations",
  "topic": "Scientific method",
  "diff": "easy",
  "t": "What sets a scientific theory apart, according to the notes?",
  "o": [
   "It is endorsed by a respected, well-known physicist",
   "It relies on suitably advanced and rigorous mathematics",
   "It has so far never once been contradicted by anyone",
   "It can in principle be proven wrong by an experiment"
  ],
  "a": 3,
  "e": "Science is defined by falsification: a theory must make a prediction an experiment could, in principle, refute.",
  "src": "guide"
 },
 {
  "id": "f-002",
  "cat": "foundations",
  "topic": "Quantities & units",
  "diff": "easy",
  "t": "A physical quantity always consists of which two parts?",
  "o": [
   "A direction together with a magnitude",
   "A governing formula and an associated constant",
   "A defining symbol and a written-out definition",
   "A numerical value together with its unit"
  ],
  "a": 3,
  "e": "Measuring means comparing to a reference scale, so every quantity has a value and a unit (e.g. 5 m).",
  "src": "guide"
 },
 {
  "id": "f-003",
  "cat": "foundations",
  "topic": "Displacement vs distance",
  "diff": "medium",
  "t": "You walk 4 m east, then 4 m back west. Which pair of values is correct?",
  "o": [
   "Distance 8 m and displacement 8 m",
   "Distance 4 m and displacement 4 m",
   "Distance 0 m and displacement 8 m",
   "Distance 8 m and displacement 0 m"
  ],
  "a": 3,
  "e": "Distance is the path length (4 + 4 = 8 m); displacement is the net position change, which is zero since you end where you started.",
  "src": "guide"
 },
 {
  "id": "f-004",
  "cat": "foundations",
  "topic": "Displacement vs distance",
  "diff": "easy",
  "t": "Which statement about displacement and distance is correct?",
  "o": [
   "Distance may be negative but displacement may not",
   "Both are always non-negative scalar quantities",
   "Displacement carries a sign while distance does not",
   "They have equal magnitude in every situation"
  ],
  "a": 2,
  "e": "Displacement Δx = x_f − x_i has a direction (sign); distance d = |Δx| is a non-negative length. They match only for straight-line motion.",
  "src": "guide"
 },
 {
  "id": "f-005",
  "cat": "foundations",
  "topic": "Velocity",
  "diff": "medium",
  "t": "On a position–time graph, the instantaneous velocity at a point equals:",
  "o": [
   "The mean height across the whole graph",
   "The area beneath the curve up to that point",
   "The height of the curve at that point",
   "The slope of the tangent at that point"
  ],
  "a": 3,
  "e": "v = dx/dt is the slope of the tangent to x(t); the average velocity is the slope of a secant between two points.",
  "src": "guide"
 },
 {
  "id": "f-006",
  "cat": "foundations",
  "topic": "Speed vs velocity",
  "diff": "easy",
  "t": "How do speed and velocity differ from one another?",
  "o": [
   "Velocity is just |speed| and so is never negative",
   "Speed carries a direction, but velocity never does",
   "They are exactly identical in every possible situation",
   "Speed is the magnitude of velocity, with no direction"
  ],
  "a": 3,
  "e": "Speed S = |v| is a non-negative scalar; velocity also carries a direction and can be negative.",
  "src": "guide"
 },
 {
  "id": "f-007",
  "cat": "foundations",
  "topic": "Acceleration",
  "diff": "medium",
  "t": "A car drives around a bend at a steady 50 km/h. Is it accelerating?",
  "o": [
   "No, because the magnitude of its speed stays constant",
   "Yes, because its direction (so its velocity) changes",
   "Only if it also happens to be steadily speeding up",
   "No, since acceleration strictly requires a speed change"
  ],
  "a": 1,
  "e": "Acceleration is the rate of change of velocity, a vector. Changing direction changes velocity even at constant speed, so it accelerates.",
  "src": "guide"
 },
 {
  "id": "f-008",
  "cat": "foundations",
  "topic": "Calculus of motion",
  "diff": "medium",
  "t": "Acceleration is related to position by which of these?",
  "o": [
   "The second derivative of position with respect to time",
   "The first derivative of position with respect to time",
   "Position divided by the elapsed time squared",
   "The time-integral of velocity taken over the motion"
  ],
  "a": 0,
  "e": "a = dv/dt = d²x/dt²: velocity is the first derivative of position, acceleration the second.",
  "src": "guide"
 },
 {
  "id": "f-009",
  "cat": "foundations",
  "topic": "Constant acceleration",
  "diff": "medium",
  "t": "Under constant acceleration, the position–time graph takes what shape?",
  "o": [
   "A flat horizontal straight line",
   "A sloped straight line of fixed gradient",
   "A parabola (quadratic curve)",
   "A rising exponential curve"
  ],
  "a": 2,
  "e": "x(t) = ½a₀t² + v₀t + x₀ is quadratic, so the graph is a parabola; its derivative (velocity) is the straight line.",
  "src": "guide"
 },
 {
  "id": "f-010",
  "cat": "foundations",
  "topic": "Constant velocity",
  "diff": "easy",
  "t": "If the velocity is constant, what are the acceleration and the position graph?",
  "o": [
   "Constant non-zero acceleration, with position a parabola",
   "Steadily rising acceleration, with position curving up",
   "Zero acceleration, with position a flat horizontal line",
   "Zero acceleration, with position a sloped straight line"
  ],
  "a": 3,
  "e": "Constant v means a = 0, and x(t) = v₀t + x₀ is a straight line whose slope is v₀.",
  "src": "guide"
 },
 {
  "id": "f-011",
  "cat": "foundations",
  "topic": "3D motion",
  "diff": "hard",
  "t": "In 3D, when does distance travelled equal the magnitude of the displacement?",
  "o": [
   "Never — in three dimensions they always differ",
   "Only for straight-line motion with no reversal",
   "Always, since the two are defined to be equal",
   "Only when the moving object has constant speed"
  ],
  "a": 1,
  "e": "A curved route is longer than the straight-line displacement, so d ≠ |Δr⃗| in general; they match only for straight, non-reversing motion.",
  "src": "guide"
 },
 {
  "id": "f-012",
  "cat": "foundations",
  "topic": "3D motion",
  "diff": "easy",
  "t": "To get the velocity from a 3D position vector r⃗(t) = (x, y, z), you:",
  "o": [
   "Differentiate each component with respect to time",
   "Multiply each component by the total elapsed time",
   "Take the overall magnitude of the position vector",
   "Add the three position components all together"
  ],
  "a": 0,
  "e": "Velocity is found component-by-component: v⃗ = dr⃗/dt = (dx/dt, dy/dt, dz/dt).",
  "src": "guide"
 },
 {
  "id": "dy-001",
  "cat": "dynamics",
  "topic": "Newton's 1st law",
  "diff": "easy",
  "t": "With no net force acting, Newton's first law says an object will:",
  "o": [
   "Keep moving straight at constant velocity",
   "Travel around in a circle at constant speed",
   "Speed up at a steady, uniform rate, forever",
   "Gradually slow down and come to a stop"
  ],
  "a": 0,
  "e": "The law of inertia: motion needs no cause, only a change of motion does. With zero net force, velocity stays constant (including zero).",
  "src": "guide"
 },
 {
  "id": "dy-002",
  "cat": "dynamics",
  "topic": "Newton's 2nd law",
  "diff": "medium",
  "t": "Which is the most general statement of Newton's second law?",
  "o": [
   "F = mv, i.e. force is equal to momentum",
   "F⃗ = dp⃗/dt, the rate of change of momentum",
   "p = mv, i.e. momentum is mass times velocity",
   "F = ma, valid in absolutely every case"
  ],
  "a": 1,
  "e": "F⃗ = dp⃗/dt is the general law. F = ma is the special case for constant mass; it fails for systems like rockets that lose mass.",
  "src": "guide"
 },
 {
  "id": "dy-003",
  "cat": "dynamics",
  "topic": "Newton's 2nd law",
  "diff": "medium",
  "t": "F = ma follows from F = dp/dt only when mass is constant because then:",
  "o": [
   "The acceleration is guaranteed to be constant",
   "The mass can be taken outside the time derivative",
   "The velocity of the object has to be zero",
   "The total momentum of the object is zero"
  ],
  "a": 1,
  "e": "With m constant, d(mv⃗)/dt = m·dv⃗/dt = ma⃗. If m varies in time it cannot be pulled out of the derivative.",
  "src": "guide"
 },
 {
  "id": "dy-004",
  "cat": "dynamics",
  "topic": "Newton's 3rd law",
  "diff": "medium",
  "t": "A book rests on a table. The reaction to 'Earth pulls the book down' is:",
  "o": [
   "The table pushing upward on the book",
   "The floor pushing upward on the table",
   "The book pushing downward on the table",
   "The book pulling upward on the Earth"
  ],
  "a": 3,
  "e": "Action–reaction pairs act on different bodies and are the same type of force. The reaction to gravity on the book is the book's gravity on Earth.",
  "src": "guide"
 },
 {
  "id": "dy-005",
  "cat": "dynamics",
  "topic": "Units",
  "diff": "easy",
  "t": "One newton is equivalent to which combination of base units?",
  "o": [
   "kg·m/s",
   "kg·m²/s²",
   "kg·m/s²",
   "kg/s²"
  ],
  "a": 2,
  "e": "From F = ma, 1 N = 1 kg × 1 m/s² = 1 kg·m/s². (kg·m²/s² is the joule.)",
  "src": "guide"
 },
 {
  "id": "dy-006",
  "cat": "dynamics",
  "topic": "Free fall",
  "diff": "medium",
  "t": "In a vacuum, why do a hammer and a feather fall side by side?",
  "o": [
   "The two objects have exactly equal weight",
   "Air resistance acts equally on each of them",
   "The mass cancels, so both accelerate at g",
   "Gravity happens to pull harder on the feather"
  ],
  "a": 2,
  "e": "Setting F_g = ma gives a = g independent of mass — the mass cancels. In a vacuum there is no drag to hold the feather back.",
  "src": "guide"
 },
 {
  "id": "dy-007",
  "cat": "dynamics",
  "topic": "Air resistance",
  "diff": "hard",
  "t": "With drag F = −cv, a constantly driven object reaches a terminal velocity of:",
  "o": [
   "F_α divided by m",
   "F_α divided by c",
   "F_α multiplied by c",
   "c divided by F_α"
  ],
  "a": 1,
  "e": "As t → ∞ the exponential dies and v → F_α/c, where the drag exactly balances the driving force.",
  "src": "guide"
 },
 {
  "id": "dy-008",
  "cat": "dynamics",
  "topic": "Air resistance",
  "diff": "medium",
  "t": "In v(t) = (F_α/c)(1 − e^(−t/τ)), the time constant τ governs:",
  "o": [
   "The value of the final terminal speed",
   "How quickly the speed levels off",
   "The total distance that is travelled",
   "The magnitude of the driving force"
  ],
  "a": 1,
  "e": "τ = m/c sets how fast the exponential approach happens; the terminal value F_α/c is set separately.",
  "src": "guide"
 },
 {
  "id": "dy-009",
  "cat": "dynamics",
  "topic": "Harmonic oscillator",
  "diff": "medium",
  "t": "The equation m·z̈ = −kz produces motion that is:",
  "o": [
   "A steady constant velocity",
   "A single one-off decaying pulse",
   "An oscillation at ω = √(k/m)",
   "A runaway exponential growth"
  ],
  "a": 2,
  "e": "Acceleration proportional to minus position is the signature of simple harmonic motion, oscillating at ω = √(k/m).",
  "src": "guide"
 },
 {
  "id": "dy-010",
  "cat": "dynamics",
  "topic": "Harmonic oscillator",
  "diff": "hard",
  "t": "For the spring oscillator, increasing the mass m makes the angular frequency ω:",
  "o": [
   "Negative",
   "Smaller",
   "Unchanged",
   "Larger"
  ],
  "a": 1,
  "e": "ω = √(k/m): a larger mass lowers ω (slower oscillation); a stiffer spring (larger k) raises it.",
  "src": "guide"
 },
 {
  "id": "dy-011",
  "cat": "dynamics",
  "topic": "Galilean relativity",
  "diff": "medium",
  "t": "You walk forward at 5 km/h on a train doing 80 km/h. Your speed over the ground is:",
  "o": [
   "75 km/h, found by subtracting one from the other",
   "80 km/h, simply the forward speed of the train",
   "85 km/h, since the velocities add together",
   "5 km/h, which is just your own walking speed"
  ],
  "a": 2,
  "e": "The Galilean rule u′ = u + V₀: velocities add, giving 80 + 5 = 85 km/h relative to the ground.",
  "src": "guide"
 },
 {
  "id": "dy-012",
  "cat": "dynamics",
  "topic": "Galilean relativity",
  "diff": "hard",
  "t": "Which quantity is identical for two observers in different inertial frames?",
  "o": [
   "Displacement",
   "Velocity",
   "Acceleration",
   "Position"
  ],
  "a": 2,
  "e": "Differentiating u′ = u + V₀ gives a′ = a: acceleration (and so force) is the same, while position and velocity differ between frames.",
  "src": "guide"
 },
 {
  "id": "dy-013",
  "cat": "dynamics",
  "topic": "Fictitious forces",
  "diff": "hard",
  "t": "Fictitious forces such as the centrifugal force show up when:",
  "o": [
   "The body involved has a very large mass",
   "No net force at all acts on the body",
   "The reference frame moves at constant velocity",
   "The reference frame is itself accelerating"
  ],
  "a": 3,
  "e": "If V₀ or r₀ is time-dependent the frame accelerates, and extra (fictitious) forces must be added to make Newton's laws hold there.",
  "src": "guide"
 },
 {
  "id": "dy-014",
  "cat": "dynamics",
  "topic": "Momentum",
  "diff": "easy",
  "t": "The momentum of a moving object is defined as:",
  "o": [
   "mv",
   "½mv²",
   "ma",
   "mgh"
  ],
  "a": 0,
  "e": "Momentum p⃗ = mv⃗ (units kg·m/s). ½mv² is kinetic energy; ma is force; mgh is gravitational potential energy.",
  "src": "guide"
 },
 {
  "id": "en-001",
  "cat": "energy",
  "topic": "Work",
  "diff": "medium",
  "t": "A waiter carries a tray horizontally at steady height. The holding force does:",
  "o": [
   "A large amount of positive work",
   "Work equal to the tray's weight times distance",
   "Zero work, being perpendicular to the motion",
   "Negative work, since it opposes gravity"
  ],
  "a": 2,
  "e": "Work uses F·ds, the component along the motion. The upward holding force is perpendicular to the horizontal motion, so it does zero work.",
  "src": "guide"
 },
 {
  "id": "en-002",
  "cat": "energy",
  "topic": "Work",
  "diff": "easy",
  "t": "For a constant force at angle θ to a straight displacement d, the work is:",
  "o": [
   "F·d / cosθ",
   "F·d·sinθ",
   "F·d·cosθ",
   "F·d·tanθ"
  ],
  "a": 2,
  "e": "Only the component along the motion, F·cosθ, does work: W = |F|cosθ·d. At θ = 90° this is zero.",
  "src": "guide"
 },
 {
  "id": "en-003",
  "cat": "energy",
  "topic": "Units",
  "diff": "easy",
  "t": "The joule, the unit of work and energy, is the same as:",
  "o": [
   "1 kg·m/s",
   "1 N·m",
   "1 N/m",
   "1 N·s"
  ],
  "a": 1,
  "e": "Work is force times distance, so 1 J = 1 N·m = 1 kg·m²/s².",
  "src": "guide"
 },
 {
  "id": "en-004",
  "cat": "energy",
  "topic": "Kinetic energy",
  "diff": "medium",
  "t": "A car doubles its speed. Its kinetic energy then becomes:",
  "o": [
   "Reduced to half of before",
   "Four times as large",
   "Exactly the same as before",
   "Twice as large as it was before"
  ],
  "a": 1,
  "e": "E_kin = ½mv² depends on speed squared, so doubling v multiplies the energy by 2² = 4.",
  "src": "guide"
 },
 {
  "id": "en-005",
  "cat": "energy",
  "topic": "Potential energy",
  "diff": "medium",
  "t": "The change in potential energy is defined, in terms of work, as:",
  "o": [
   "ΔE_pot = −W",
   "ΔE_pot = ½W",
   "ΔE_pot = W²",
   "ΔE_pot = +W"
  ],
  "a": 0,
  "e": "Potential energy is the cost of placing an object in the field, so ΔE_pot = −W (the work done by the field).",
  "src": "guide"
 },
 {
  "id": "en-006",
  "cat": "energy",
  "topic": "Spring energy",
  "diff": "medium",
  "t": "A spring is stretched twice as far as before. Its stored energy becomes:",
  "o": [
   "Unchanged",
   "Halved",
   "Doubled",
   "Quadrupled"
  ],
  "a": 3,
  "e": "E_pot = ½k(Δx)² grows with the square of the stretch, so twice the stretch stores four times the energy.",
  "src": "guide"
 },
 {
  "id": "en-007",
  "cat": "energy",
  "topic": "Conservative forces",
  "diff": "hard",
  "t": "The defining property of a conservative force is that:",
  "o": [
   "Its work around any closed path is zero",
   "It stays constant in size everywhere",
   "It can never do any negative work",
   "It always points vertically downward"
  ],
  "a": 0,
  "e": "Round-trip work is zero, so work depends only on the endpoints, not the path. Gravity, the electric force and springs qualify.",
  "src": "guide"
 },
 {
  "id": "en-008",
  "cat": "energy",
  "topic": "Conservative forces",
  "diff": "medium",
  "t": "Which of these is NOT a conservative force?",
  "o": [
   "The spring force",
   "Friction",
   "Gravity",
   "The electrostatic force"
  ],
  "a": 1,
  "e": "Friction (and drag) dissipate energy as heat, so the work around a loop is not zero — they are non-conservative.",
  "src": "guide"
 },
 {
  "id": "en-009",
  "cat": "energy",
  "topic": "Conservation of energy",
  "diff": "medium",
  "t": "A ball is released from rest at height h. Ignoring air drag, its speed at the bottom is:",
  "o": [
   "√(2gh)",
   "gh",
   "2gh",
   "√(gh)"
  ],
  "a": 0,
  "e": "Setting mgh = ½mv² and cancelling m gives v = √(2gh); the mass and the shape of the slope don't matter.",
  "src": "guide"
 },
 {
  "id": "en-010",
  "cat": "energy",
  "topic": "Conservation of energy",
  "diff": "hard",
  "t": "Why is the energy-conservation method often easier than working with forces?",
  "o": [
   "It removes the need to know the mass",
   "It applies only to frictionless inclines",
   "It hands you the travel time for free",
   "It needs only the start and end states"
  ],
  "a": 3,
  "e": "Comparing energy at two moments skips the force-and-time integration — ideal when you want a speed or height rather than timing.",
  "src": "guide"
 },
 {
  "id": "en-011",
  "cat": "energy",
  "topic": "Work–energy theorem",
  "diff": "medium",
  "t": "The work–energy theorem says the net work done on a body equals its change in:",
  "o": [
   "Total energy",
   "Momentum",
   "Kinetic energy",
   "Potential energy"
  ],
  "a": 2,
  "e": "W = ΔE_kin: positive net work speeds an object up, negative net work slows it down.",
  "src": "guide"
 },
 {
  "id": "en-012",
  "cat": "energy",
  "topic": "Oscillator energy",
  "diff": "hard",
  "t": "As a frictionless spring oscillates, the kinetic and potential energies:",
  "o": [
   "Always add up to precisely zero",
   "Trade off, but their sum stays fixed",
   "Both grow steadily larger as time passes",
   "Each remains separately constant in value"
  ],
  "a": 1,
  "e": "Energy sloshes between motion (kinetic) and the spring (potential), but the total E_tot = ½mv₀² + ½kz₀² is conserved.",
  "src": "guide"
 },
 {
  "id": "mo-001",
  "cat": "momentum",
  "topic": "Conservation",
  "diff": "medium",
  "t": "The total momentum of a system is conserved exactly when:",
  "o": [
   "No net external force acts on it",
   "The kinetic energy is also conserved",
   "The collision happens to be elastic",
   "All the objects have equal masses"
  ],
  "a": 0,
  "e": "F_net = dP/dt, so zero net external force means P is constant — this holds for every collision, elastic or not.",
  "src": "guide"
 },
 {
  "id": "mo-002",
  "cat": "momentum",
  "topic": "Conservation vs energy",
  "diff": "hard",
  "t": "In a car crash where the cars crumple together, which statement is true?",
  "o": [
   "Neither momentum nor kinetic energy is conserved",
   "Both momentum and kinetic energy are conserved",
   "Kinetic energy is conserved but momentum is not",
   "Momentum is conserved but kinetic energy is not"
  ],
  "a": 3,
  "e": "Momentum is conserved in any collision with no external force; kinetic energy is lost to heat, sound and deformation, making it inelastic.",
  "src": "guide"
 },
 {
  "id": "mo-003",
  "cat": "momentum",
  "topic": "Recoil",
  "diff": "medium",
  "t": "A rifle is far heavier than its bullet. Its recoil speed compared to the bullet's is:",
  "o": [
   "Equal in size but opposite in direction",
   "Much smaller, due to its larger mass",
   "Larger, in order to conserve energy",
   "Zero, because the rifle is held firmly"
  ],
  "a": 1,
  "e": "From V_R = −(m_B/m_R)V_B the momenta are equal and opposite, so the heavy rifle recoils slowly while the light bullet flies fast.",
  "src": "guide"
 },
 {
  "id": "mo-004",
  "cat": "momentum",
  "topic": "Inelastic collision",
  "diff": "hard",
  "t": "A moving rail car couples to an identical stationary one. Their speed afterward is:",
  "o": [
   "A quarter of the original speed",
   "Half the original speed",
   "The original speed",
   "Twice the original speed"
  ],
  "a": 1,
  "e": "Momentum conservation with equal masses: mV = 2m·V′, so V′ = V/2 (and half the kinetic energy is lost).",
  "src": "guide"
 },
 {
  "id": "mo-005",
  "cat": "momentum",
  "topic": "Inelastic collision",
  "diff": "hard",
  "t": "When two identical cars couple (one initially still), how much kinetic energy is lost?",
  "o": [
   "About a quarter",
   "None of it",
   "All of it",
   "Exactly half"
  ],
  "a": 3,
  "e": "Before: ½mV². After: ½(2m)(V/2)² = ¼mV². Exactly half the kinetic energy is converted to heat, sound and deformation.",
  "src": "guide"
 },
 {
  "id": "mo-006",
  "cat": "momentum",
  "topic": "Elastic collision",
  "diff": "medium",
  "t": "What separates an elastic collision from an inelastic one?",
  "o": [
   "Kinetic energy is conserved when elastic",
   "The objects stick together when elastic",
   "External force is absent only when elastic",
   "Momentum is conserved only when elastic"
  ],
  "a": 0,
  "e": "Both conserve momentum; the elastic case additionally conserves kinetic energy. Sticking together is perfectly inelastic.",
  "src": "guide"
 },
 {
  "id": "mo-007",
  "cat": "momentum",
  "topic": "Elastic 1D",
  "diff": "hard",
  "t": "A ball elastically hits a stationary ball of equal mass head-on. Afterward:",
  "o": [
   "The first stops and the second takes the speed",
   "Both balls move off at half the speed",
   "The first continues and the second stays put",
   "Both balls bounce straight back"
  ],
  "a": 0,
  "e": "Equal-mass elastic collisions exchange velocities, so the incoming ball stops dead and the struck ball leaves with the original speed.",
  "src": "guide"
 },
 {
  "id": "mo-008",
  "cat": "momentum",
  "topic": "Elastic 1D",
  "diff": "medium",
  "t": "For two equal masses in a 1D elastic collision, the general outcome is that they:",
  "o": [
   "Exchange their velocities",
   "Each double their speed",
   "Both come to a stop",
   "Split their momentum evenly"
  ],
  "a": 0,
  "e": "Solving momentum plus energy conservation for equal masses gives v₁′ = v₂ and v₂′ = v₁: a clean swap of velocities.",
  "src": "guide"
 },
 {
  "id": "mo-009",
  "cat": "momentum",
  "topic": "2D collisions",
  "diff": "hard",
  "t": "In a two-dimensional collision, momentum conservation is applied:",
  "o": [
   "Only to the faster of the objects",
   "Only to the total combined speed",
   "Only along the initial line of motion",
   "Separately along each coordinate axis"
  ],
  "a": 3,
  "e": "Momentum is a vector, so it is conserved component-by-component: the x-momenta balance and the y-momenta balance independently.",
  "src": "guide"
 },
 {
  "id": "mo-010",
  "cat": "momentum",
  "topic": "Impulse",
  "diff": "medium",
  "t": "Why do airbags and safety nets reduce injury during a sudden stop?",
  "o": [
   "They cut down the total change in momentum",
   "They turn the collision into an elastic one",
   "They stretch out the stop, lowering the force",
   "They build the kinetic energy up gradually"
  ],
  "a": 2,
  "e": "The momentum change is fixed, but spreading the stop over more distance/time reduces the average force (W = F·d), keeping it survivable.",
  "src": "guide"
 },
 {
  "id": "mo-011",
  "cat": "momentum",
  "topic": "Units",
  "diff": "easy",
  "t": "The SI units of momentum are:",
  "o": [
   "kg·m/s²",
   "kg·m/s",
   "kg/(m·s)",
   "kg·m²/s"
  ],
  "a": 1,
  "e": "p = mv has units kg·m/s. (kg·m/s² is the newton.)",
  "src": "guide"
 },
 {
  "id": "mo-012",
  "cat": "momentum",
  "topic": "Internal forces",
  "diff": "hard",
  "t": "During a collision the contact forces don't change the system's total momentum because:",
  "o": [
   "They are exactly zero during the whole contact",
   "They are over far too quickly to matter at all",
   "They act only on the lighter of the two bodies",
   "They are internal and cancel out (Newton 3)"
  ],
  "a": 3,
  "e": "By Newton's third law the two contact forces are equal and opposite, so the net internal force is zero and total momentum is unchanged.",
  "src": "guide"
 },
 {
  "id": "ro-001",
  "cat": "rotation",
  "topic": "Angular analogy",
  "diff": "easy",
  "t": "Angular velocity ω is the rotational analogue of which linear quantity?",
  "o": [
   "Velocity",
   "Force",
   "Position",
   "Acceleration"
  ],
  "a": 0,
  "e": "ω = dθ/dt mirrors v = dr/dt; angle plays the role of position, so ω is the analogue of velocity.",
  "src": "guide"
 },
 {
  "id": "ro-002",
  "cat": "rotation",
  "topic": "Angular analogy",
  "diff": "medium",
  "t": "The rotational analogue of force is:",
  "o": [
   "Moment of inertia",
   "Angular velocity",
   "Torque",
   "Angular momentum"
  ],
  "a": 2,
  "e": "Torque τ⃗ = dL⃗/dt = r⃗ × F⃗ plays the role of force; angular momentum is the analogue of momentum, and I of mass.",
  "src": "guide"
 },
 {
  "id": "ro-003",
  "cat": "rotation",
  "topic": "v = ωr",
  "diff": "medium",
  "t": "Two kids ride a merry-go-round, one near the centre, one at the rim. The rim child has:",
  "o": [
   "A larger linear speed v = ωr",
   "A smaller angular velocity ω",
   "An identical linear speed v",
   "A larger angular velocity ω"
  ],
  "a": 0,
  "e": "Both share the same ω, but v = ωr grows with distance from the axis, so the rim child moves faster.",
  "src": "guide"
 },
 {
  "id": "ro-004",
  "cat": "rotation",
  "topic": "Moment of inertia",
  "diff": "medium",
  "t": "The moment of inertia is the rotational analogue of:",
  "o": [
   "Energy",
   "Mass",
   "Force",
   "Velocity"
  ],
  "a": 1,
  "e": "I measures resistance to changes in spin, just as mass measures resistance to changes in motion. For a point mass, I = mr².",
  "src": "guide"
 },
 {
  "id": "ro-005",
  "cat": "rotation",
  "topic": "Moment of inertia",
  "diff": "hard",
  "t": "For a point mass, moving it farther from the axis affects its moment of inertia how?",
  "o": [
   "I decreases as the distance grows",
   "I grows in direct proportion to the distance",
   "I stays exactly the same",
   "I grows with the square of the distance"
  ],
  "a": 3,
  "e": "I = mr², so doubling the distance from the axis quadruples the moment of inertia.",
  "src": "guide"
 },
 {
  "id": "ro-006",
  "cat": "rotation",
  "topic": "Angular momentum",
  "diff": "medium",
  "t": "Angular momentum is defined by which expression?",
  "o": [
   "L⃗ = mv⃗",
   "L⃗ = r⃗ × p⃗",
   "L⃗ = ½Iω²",
   "L⃗ = Iα"
  ],
  "a": 1,
  "e": "L⃗ = r⃗ × p⃗, and for a rigid body this equals Iω. ½Iω² is rotational energy; Iα relates to torque.",
  "src": "guide"
 },
 {
  "id": "ro-007",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "hard",
  "t": "Angular momentum is conserved precisely when:",
  "o": [
   "No net external force acts",
   "The moment of inertia is fixed",
   "No net external torque acts",
   "The kinetic energy is conserved"
  ],
  "a": 2,
  "e": "Since τ⃗ = dL⃗/dt, zero net torque means L⃗ is constant. (Zero net force conserves linear momentum — a classic trap.)",
  "src": "guide"
 },
 {
  "id": "ro-008",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "hard",
  "t": "A spinning skater pulls their arms in and speeds up. This happens because:",
  "o": [
   "Their applied torque has suddenly increased a lot",
   "Their moment of inertia drops, so ω rises",
   "Their total angular momentum has increased",
   "Friction is quietly feeding in some extra energy"
  ],
  "a": 1,
  "e": "With no external torque, L = Iω is conserved. Pulling the arms in lowers I, so ω must rise to compensate.",
  "src": "guide"
 },
 {
  "id": "ro-009",
  "cat": "rotation",
  "topic": "Rotational energy",
  "diff": "medium",
  "t": "The rotational kinetic energy of a spinning body is:",
  "o": [
   "½mv²",
   "Iα",
   "½Iω²",
   "Iω"
  ],
  "a": 2,
  "e": "E_rot = ½Iω², the exact analogue of ½mv²; it can also be written as |L|²/2I.",
  "src": "guide"
 },
 {
  "id": "os-001",
  "cat": "oscillations",
  "topic": "SHM",
  "diff": "easy",
  "t": "The natural angular frequency of a mass–spring oscillator is:",
  "o": [
   "m/k",
   "√(k/m)",
   "k/m",
   "√(m/k)"
  ],
  "a": 1,
  "e": "ω₀ = √(k/m): a stiffer spring or a lighter mass oscillates faster.",
  "src": "guide"
 },
 {
  "id": "os-002",
  "cat": "oscillations",
  "topic": "SHM energy",
  "diff": "medium",
  "t": "Where in its swing does a frictionless oscillator carry the most kinetic energy?",
  "o": [
   "Exactly one quarter of the way out",
   "Passing through the central equilibrium point",
   "It is the same at every point of the swing",
   "At the turning points of maximum displacement"
  ],
  "a": 1,
  "e": "At the centre all the energy is kinetic (maximum speed); at the turning points it is all potential (momentarily at rest).",
  "src": "guide"
 },
 {
  "id": "os-003",
  "cat": "oscillations",
  "topic": "Damping",
  "diff": "medium",
  "t": "In the notes, the damping force is modelled as one that is:",
  "o": [
   "Proportional to velocity, opposing motion",
   "Constant in both its size and direction",
   "Proportional to the displacement from rest",
   "Always proportional to the acceleration"
  ],
  "a": 0,
  "e": "The damping force is F_d = −bv: proportional to velocity and always opposing the motion, bleeding energy away.",
  "src": "guide"
 },
 {
  "id": "os-004",
  "cat": "oscillations",
  "topic": "Damping regimes",
  "diff": "hard",
  "t": "An underdamped oscillator (b²/4m² < k/m) behaves in which way?",
  "o": [
   "It holds a perfectly constant amplitude forever",
   "It creeps slowly back to rest without oscillating",
   "It oscillates with a steadily decaying amplitude",
   "Its amplitude keeps growing larger over time"
  ],
  "a": 2,
  "e": "Light damping gives complex roots: the system still oscillates (at ω′) but inside a shrinking exponential envelope.",
  "src": "guide"
 },
 {
  "id": "os-005",
  "cat": "oscillations",
  "topic": "Damping regimes",
  "diff": "hard",
  "t": "What best characterises the overdamped case (b²/4m² > k/m)?",
  "o": [
   "A faster-than-usual oscillation",
   "A slow return to rest, no oscillation",
   "Amplitude growing linearly in time",
   "Sustained resonance build-up"
  ],
  "a": 1,
  "e": "With strong damping the roots are real and negative, so the system creeps back to equilibrium without oscillating.",
  "src": "guide"
 },
 {
  "id": "os-006",
  "cat": "oscillations",
  "topic": "Damped frequency",
  "diff": "medium",
  "t": "Compared with ω₀, the oscillation frequency ω′ of an underdamped system is:",
  "o": [
   "Lower",
   "Higher",
   "Identical",
   "Zero"
  ],
  "a": 0,
  "e": "ω′ = √(k/m − b²/4m²) is smaller than ω₀ = √(k/m): damping slows the oscillation slightly.",
  "src": "guide"
 },
 {
  "id": "os-007",
  "cat": "oscillations",
  "topic": "Shock absorbers",
  "diff": "medium",
  "t": "Car shock absorbers are tuned near critical damping so the body:",
  "o": [
   "Resonates gently with the rhythm of the road",
   "Never moves at all no matter how big the bump",
   "Settles fast without oscillating or wallowing",
   "Bounces up and down several times after a bump"
  ],
  "a": 2,
  "e": "Critical damping returns to rest as fast as possible without overshoot — neither bouncing (underdamped) nor sluggish (overdamped).",
  "src": "guide"
 },
 {
  "id": "os-008",
  "cat": "oscillations",
  "topic": "Driven oscillator",
  "diff": "hard",
  "t": "For a driven oscillator, the steady response grows largest when the driving frequency ω:",
  "o": [
   "Is held at exactly zero",
   "Sits well above the natural ω₀",
   "Matches the natural frequency ω₀",
   "Sits well below the natural ω₀"
  ],
  "a": 2,
  "e": "The response carries a factor 1/(ω₀² − ω²), which blows up as ω approaches ω₀ — that is resonance.",
  "src": "guide"
 },
 {
  "id": "os-009",
  "cat": "oscillations",
  "topic": "Resonance",
  "diff": "hard",
  "t": "At exact resonance (ω = ω₀) in the ideal undamped case, the amplitude:",
  "o": [
   "Cycles back and forth between two fixed values",
   "Stays large but perfectly constant in size",
   "Decays away to zero fairly quickly after a while",
   "Grows linearly with time, without bound"
  ],
  "a": 3,
  "e": "Taking the limit ω → ω₀ gives a term ∝ t·sin(ω₀t): the amplitude grows steadily, so energy heads to infinity ('self-destructs').",
  "src": "guide"
 },
 {
  "id": "os-010",
  "cat": "oscillations",
  "topic": "Resonance",
  "diff": "medium",
  "t": "Pushing a child's swing to ever-greater heights works only if you push:",
  "o": [
   "As hard as you possibly can each time",
   "At completely random, unplanned moments",
   "In time with the swing's natural rhythm",
   "Only once every second or third swing"
  ],
  "a": 2,
  "e": "Matching the drive to the natural frequency (resonance) lets each push add energy in step, building the amplitude.",
  "src": "guide"
 },
 {
  "id": "os-011",
  "cat": "oscillations",
  "topic": "Resonance damage",
  "diff": "medium",
  "t": "Why does a real resonating system reach a large but finite amplitude, not infinite?",
  "o": [
   "Energy is simply not conserved",
   "The driving force eventually runs out",
   "Real damping caps the resonance peak",
   "The frequency ω₀ drifts over time"
  ],
  "a": 2,
  "e": "The unbounded growth is the ideal undamped result; any real damping limits the resonance peak to a finite height.",
  "src": "guide"
 },
 {
  "id": "os-012",
  "cat": "oscillations",
  "topic": "Energy conservation",
  "diff": "hard",
  "t": "The total energy of a frictionless oscillator stays constant because:",
  "o": [
   "The spring constant keeps changing",
   "The oscillating mass slowly varies",
   "The sin² and cos² terms sum to one",
   "The amplitude gradually decays"
  ],
  "a": 2,
  "e": "Adding the kinetic and potential energies, the time-dependent parts combine via sin² + cos² = 1, leaving a constant total.",
  "src": "guide"
 },
 {
  "id": "wa-001",
  "cat": "waves",
  "topic": "Wave types",
  "diff": "easy",
  "t": "In a transverse wave, the particles of the medium move:",
  "o": [
   "Only ever at the wave's own speed",
   "Along the direction the wave travels",
   "At right angles to the wave's travel",
   "In small circles around the source"
  ],
  "a": 2,
  "e": "Transverse: motion is perpendicular to travel (e.g. a string). Longitudinal waves (sound) move the medium along the travel direction.",
  "src": "guide"
 },
 {
  "id": "wa-002",
  "cat": "waves",
  "topic": "Wave types",
  "diff": "easy",
  "t": "Sound travelling through air is which kind of wave?",
  "o": [
   "Electromagnetic",
   "Standing",
   "Transverse",
   "Longitudinal"
  ],
  "a": 3,
  "e": "Sound is longitudinal: air is compressed and rarefied along the direction the wave travels.",
  "src": "guide"
 },
 {
  "id": "wa-003",
  "cat": "waves",
  "topic": "What waves carry",
  "diff": "medium",
  "t": "As a wave crosses a still pond, what actually travels across the pond?",
  "o": [
   "Both the water and the energy at once",
   "Nothing physical travels at all",
   "The body of water itself",
   "Energy, while the water bobs in place"
  ],
  "a": 3,
  "e": "A wave transports energy, not matter; each bit of water just oscillates about its rest position.",
  "src": "guide"
 },
 {
  "id": "wa-004",
  "cat": "waves",
  "topic": "v = λf",
  "diff": "easy",
  "t": "How are a wave's speed, wavelength and frequency related?",
  "o": [
   "v = λ / f",
   "v = λ + f",
   "v = λ f",
   "v = f / λ"
  ],
  "a": 2,
  "e": "One wavelength passes per period, so v = λ/T = λf.",
  "src": "guide"
 },
 {
  "id": "wa-005",
  "cat": "waves",
  "topic": "v = λf",
  "diff": "medium",
  "t": "A wave's speed is fixed by its medium. If its frequency rises, the wavelength must:",
  "o": [
   "Increase",
   "Become zero",
   "Stay the same",
   "Decrease"
  ],
  "a": 3,
  "e": "With v fixed and v = λf, raising f forces λ down so the product stays constant.",
  "src": "guide"
 },
 {
  "id": "wa-006",
  "cat": "waves",
  "topic": "Speed on a string",
  "diff": "hard",
  "t": "On a stretched string, the wave speed v = √(F/μ) increases when you:",
  "o": [
   "Switch to a thicker, heavier string",
   "Tighten the string further",
   "Loosen the string's tension",
   "Make the string considerably longer"
  ],
  "a": 1,
  "e": "Higher tension F raises the speed; larger mass-per-length μ lowers it. That is why thick (heavy) strings sound lower.",
  "src": "guide"
 },
 {
  "id": "wa-007",
  "cat": "waves",
  "topic": "Wave equation",
  "diff": "hard",
  "t": "The 1D wave equation relates the second time-derivative of displacement to:",
  "o": [
   "The wave's overall amplitude at that moment",
   "The plain displacement value at that point",
   "The second space-derivative, times v²",
   "The first space-derivative of the displacement"
  ],
  "a": 2,
  "e": "∂²u/∂t² = v²·∂²u/∂x²: the temporal curvature equals v² times the spatial curvature.",
  "src": "guide"
 },
 {
  "id": "wa-008",
  "cat": "waves",
  "topic": "Dispersion relation",
  "diff": "medium",
  "t": "Putting a sine wave into the wave equation gives the dispersion relation:",
  "o": [
   "ω = v k",
   "ω = k / v",
   "ω = v / k",
   "ω = v + k"
  ],
  "a": 0,
  "e": "ω = vk, which is just v = λf rewritten with k = 2π/λ and ω = 2π/T.",
  "src": "guide"
 },
 {
  "id": "wa-009",
  "cat": "waves",
  "topic": "Reflection",
  "diff": "medium",
  "t": "A pulse on a string reflects off a fixed end. The reflected pulse is:",
  "o": [
   "Stopped dead at the wall",
   "Upright and otherwise unchanged",
   "Inverted, i.e. flipped upside-down",
   "Doubled in its height"
  ],
  "a": 2,
  "e": "A fixed end inverts the pulse; a free end reflects it upright.",
  "src": "guide"
 },
 {
  "id": "wa-010",
  "cat": "waves",
  "topic": "Superposition",
  "diff": "medium",
  "t": "When two waves overlap on a string, the resulting displacement is:",
  "o": [
   "The product of the two waves",
   "The larger of the two waves",
   "The sum of the two displacements",
   "Always exactly zero"
  ],
  "a": 2,
  "e": "Because the wave equation is linear, displacements simply add (superposition), producing interference.",
  "src": "guide"
 },
 {
  "id": "wa-011",
  "cat": "waves",
  "topic": "Standing waves",
  "diff": "hard",
  "t": "On a guitar string fixed at both ends, only certain frequencies survive because:",
  "o": [
   "The player deliberately selects them",
   "Only whole half-wavelengths fit the ends",
   "The string can vibrate only slowly",
   "Friction quietly removes the others"
  ],
  "a": 1,
  "e": "The boundary condition k_n = nπ/L allows only a discrete ladder of standing waves, with f_n = n·v/2L.",
  "src": "guide"
 },
 {
  "id": "wa-012",
  "cat": "waves",
  "topic": "Standing waves",
  "diff": "medium",
  "t": "A node of a standing wave is a point that:",
  "o": [
   "Carries the highest speed",
   "Travels along with the wave",
   "Never moves from its rest position",
   "Swings with the greatest amplitude"
  ],
  "a": 2,
  "e": "Nodes are the fixed points where sin(k_n x) = 0, so the displacement is always zero there.",
  "src": "guide"
 },
 {
  "id": "wa-013",
  "cat": "waves",
  "topic": "Wave energy",
  "diff": "hard",
  "t": "How does the energy carried by a wave depend on its amplitude?",
  "o": [
   "Inversely with the amplitude",
   "Not at all — it is independent",
   "In proportion to the amplitude squared",
   "In direct proportion to the amplitude"
  ],
  "a": 2,
  "e": "Power and energy go as A², so doubling the amplitude carries four times the energy. (This becomes |Ψ|² in quantum mechanics.)",
  "src": "guide"
 },
 {
  "id": "ql-001",
  "cat": "qlight",
  "topic": "Black body",
  "diff": "easy",
  "t": "A black body is best described as an object that:",
  "o": [
   "Absorbs all radiation that hits it",
   "Absorbs only visible wavelengths",
   "Reflects every bit of light hitting it",
   "Emits no radiation whatsoever"
  ],
  "a": 0,
  "e": "An ideal black body absorbs all incident radiation; a small hole into a cavity is an excellent real approximation.",
  "src": "guide"
 },
 {
  "id": "ql-002",
  "cat": "qlight",
  "topic": "Wien's law",
  "diff": "medium",
  "t": "As a glowing object heats up, the peak of its emitted spectrum shifts toward:",
  "o": [
   "Zero wavelength almost instantly",
   "Longer wavelengths, appearing redder",
   "Shorter wavelengths, appearing bluer",
   "No shift at all in the peak"
  ],
  "a": 2,
  "e": "Wien's law λ_max = b/T: higher T means a shorter peak wavelength, so hot objects glow red, then white-blue.",
  "src": "guide"
 },
 {
  "id": "ql-003",
  "cat": "qlight",
  "topic": "Wien's law",
  "diff": "hard",
  "t": "If a star's absolute temperature doubles, its peak emission wavelength:",
  "o": [
   "Doubles",
   "Halves",
   "Quadruples",
   "Is unchanged"
  ],
  "a": 1,
  "e": "λ_max = b/T is inversely proportional to T, so doubling T halves the peak wavelength.",
  "src": "guide"
 },
 {
  "id": "ql-004",
  "cat": "qlight",
  "topic": "Bohr model",
  "diff": "medium",
  "t": "In the Bohr model, the allowed orbit radii grow with the quantum number n as:",
  "o": [
   "In proportion to √n",
   "In proportion to n²",
   "In proportion to 1/n",
   "In proportion to n"
  ],
  "a": 1,
  "e": "r_n = a₀n², where a₀ ≈ 0.0529 nm is the Bohr radius (the n = 1 orbit).",
  "src": "guide"
 },
 {
  "id": "ql-005",
  "cat": "qlight",
  "topic": "Energy levels",
  "diff": "hard",
  "t": "Hydrogen's energy levels E_n = −13.6/n² eV are negative. What does that sign mean?",
  "o": [
   "The electron carries a negative mass",
   "The atom is fundamentally unstable",
   "The energy value is imaginary",
   "The electron is bound to the atom"
  ],
  "a": 3,
  "e": "Negative energy means the electron is bound; E = 0 is a free electron, so freeing it costs energy.",
  "src": "guide"
 },
 {
  "id": "ql-006",
  "cat": "qlight",
  "topic": "Ionization",
  "diff": "medium",
  "t": "The ionization energy of hydrogen from its ground state is about:",
  "o": [
   "13.6 eV",
   "27.2 eV",
   "3.4 eV",
   "1.1 eV"
  ],
  "a": 0,
  "e": "Since E₁ = −13.6 eV and E∞ = 0, removing the electron costs |E₁| = 13.6 eV, matching experiment.",
  "src": "guide"
 },
 {
  "id": "ql-007",
  "cat": "qlight",
  "topic": "Spectral lines",
  "diff": "hard",
  "t": "An atom emits light only at sharp, specific wavelengths because:",
  "o": [
   "Only specific gaps between levels exist",
   "The nucleus vibrates at random",
   "Electrons may hold any energy at all",
   "Photons may carry any energy at all"
  ],
  "a": 0,
  "e": "Transitions occur between discrete levels, so hf = E_i − E_f takes only specific values — a line spectrum unique to each element.",
  "src": "guide"
 },
 {
  "id": "ql-008",
  "cat": "qlight",
  "topic": "Spectral series",
  "diff": "medium",
  "t": "In the Rydberg formula, transitions ending on n_f = 2 give which (visible) series?",
  "o": [
   "The Brackett series",
   "The Lyman series",
   "The Paschen series",
   "The Balmer series"
  ],
  "a": 3,
  "e": "Balmer (n_f = 2) lines are visible; Lyman (n_f = 1) is ultraviolet; Paschen and Brackett (n_f = 3, 4) are infrared.",
  "src": "guide"
 },
 {
  "id": "ql-009",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "medium",
  "t": "The de Broglie wavelength of a particle is given by:",
  "o": [
   "λ = m·v / h",
   "λ = h / (m·v)",
   "λ = h·m·v",
   "λ = h / c"
  ],
  "a": 1,
  "e": "λ = h/(mv) = h/p: faster or heavier particles have shorter wavelengths.",
  "src": "guide"
 },
 {
  "id": "ql-010",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "hard",
  "t": "Why don't we notice the wave nature of an everyday object such as a thrown ball?",
  "o": [
   "Gravity completely cancels the wave out",
   "An ordinary ball simply has no wavelength at all",
   "Its de Broglie wavelength is far too small",
   "The surrounding air quickly absorbs the wave"
  ],
  "a": 2,
  "e": "λ = h/(mv) is fantastically tiny for macroscopic masses, so wave effects are unobservable; for electrons λ is measurable.",
  "src": "guide"
 },
 {
  "id": "ql-011",
  "cat": "qlight",
  "topic": "Double slit",
  "diff": "hard",
  "t": "Electrons fired one at a time at a double slit still build an interference pattern, showing:",
  "o": [
   "Each electron interferes with itself",
   "The electrons collide with each other",
   "The detector must be faulty",
   "Electrons are strictly particles"
  ],
  "a": 0,
  "e": "Even single electrons interfere, so each is delocalized and effectively goes through both slits; where it lands is probabilistic.",
  "src": "guide"
 },
 {
  "id": "ql-012",
  "cat": "qlight",
  "topic": "Double slit",
  "diff": "medium",
  "t": "The bright fringes in the electron double-slit experiment occur where:",
  "o": [
   "d·cosθ = mλ",
   "d / sinθ = mλ",
   "d·tanθ = mλ",
   "d·sinθ = mλ"
  ],
  "a": 3,
  "e": "d·sinθ = mλ — exactly the classical condition for constructive interference of waves.",
  "src": "guide"
 },
 {
  "id": "ql-013",
  "cat": "qlight",
  "topic": "Uncertainty",
  "diff": "hard",
  "t": "Heisenberg's uncertainty principle Δx·Δp ≥ ℏ/2 tells us that:",
  "o": [
   "Particles do not possess any position at all",
   "A particle's momentum is always exactly zero",
   "Position and momentum can't both be exact",
   "Our laboratory instruments are merely too crude"
  ],
  "a": 2,
  "e": "It is a fundamental limit of nature, not a measurement flaw: pinning down position perfectly makes momentum completely uncertain.",
  "src": "guide"
 },
 {
  "id": "ql-014",
  "cat": "qlight",
  "topic": "Duality",
  "diff": "medium",
  "t": "The modern view of wave–particle duality holds that:",
  "o": [
   "Only light possesses both natures",
   "Light is a wave and matter is a particle",
   "Both light and matter show both natures",
   "Duality is limited to photons alone"
  ],
  "a": 2,
  "e": "Particles have wave properties and waves have particle properties; which you observe depends on the experiment.",
  "src": "guide"
 },
 {
  "id": "qm-001",
  "cat": "qm",
  "topic": "Wave function",
  "diff": "medium",
  "t": "In quantum mechanics, the wave function Ψ of a particle:",
  "o": [
   "Completely specifies its quantum state",
   "Is equal to the particle's energy",
   "Gives the exact path it will follow",
   "Is always a purely real number"
  ],
  "a": 0,
  "e": "Ψ holds everything knowable about the system; it is generally complex-valued and predicts probabilities, not exact paths.",
  "src": "guide"
 },
 {
  "id": "qm-002",
  "cat": "qm",
  "topic": "Probability density",
  "diff": "medium",
  "t": "The probability of finding a particle in a region is obtained from Ψ by taking:",
  "o": [
   "|Ψ|² integrated over the region",
   "Ψ multiplied by the energy",
   "The value of Ψ itself there",
   "The derivative of Ψ there"
  ],
  "a": 0,
  "e": "The probability density is ρ = |Ψ|², so P = ∫|Ψ|²dx over the region — the area under the |Ψ|² curve.",
  "src": "guide"
 },
 {
  "id": "qm-003",
  "cat": "qm",
  "topic": "Normalization",
  "diff": "medium",
  "t": "The condition ∫|Ψ|²dx = 1 over all space expresses the fact that:",
  "o": [
   "The total energy is conserved",
   "The particle must be found somewhere",
   "The particle has exactly unit mass",
   "The wave function is purely real"
  ],
  "a": 1,
  "e": "Total probability over all space is 1 because the particle exists somewhere with certainty.",
  "src": "guide"
 },
 {
  "id": "qm-004",
  "cat": "qm",
  "topic": "Operators",
  "diff": "hard",
  "t": "The momentum operator in position space is:",
  "o": [
   "p̂ = ℏ²/2m",
   "p̂ = m·v",
   "p̂ = −iℏ ∂/∂x",
   "p̂ = x"
  ],
  "a": 2,
  "e": "p̂_x = −iℏ ∂/∂x acts on Ψ, while the position operator is simply x̂ = x (multiply by x).",
  "src": "guide"
 },
 {
  "id": "qm-005",
  "cat": "qm",
  "topic": "Hermiticity",
  "diff": "hard",
  "t": "Observables are Hermitian operators because Hermiticity guarantees that:",
  "o": [
   "The operator is simple to invert",
   "The operator commutes with all others",
   "The measured values come out real",
   "The wave function stays normalized"
  ],
  "a": 2,
  "e": "Measurements yield real numbers, and Hermitian operators (Â† = Â) have real expectation values, so observables must be Hermitian.",
  "src": "guide"
 },
 {
  "id": "qm-006",
  "cat": "qm",
  "topic": "Linearity",
  "diff": "medium",
  "t": "An operator  is linear if, for any states Ψ, φ and constants a, b:",
  "o": [
   "Â(Ψ·φ) = ÂΨ · Âφ",
   "ÂΨ = Ψ + a always",
   "Â(aΨ + bφ) = a·ÂΨ + b·Âφ",
   "Â(Ψ) = Ψ in all cases"
  ],
  "a": 2,
  "e": "Linearity means the operator distributes over sums and pulls out constants, which preserves superposition.",
  "src": "guide"
 },
 {
  "id": "qm-007",
  "cat": "qm",
  "topic": "Expectation value",
  "diff": "medium",
  "t": "An expectation value ⟨Â⟩ in quantum mechanics represents:",
  "o": [
   "The largest result that is possible",
   "The single value always measured",
   "The average over many measurements",
   "The uncertainty of the measurement"
  ],
  "a": 2,
  "e": "⟨Â⟩ = ∫Ψ*ÂΨ dx is the long-run average of many measurements on identically prepared systems — like a die's average of 3.5.",
  "src": "guide"
 },
 {
  "id": "qm-008",
  "cat": "qm",
  "topic": "Commutators",
  "diff": "hard",
  "t": "Two observables can be known together to arbitrary precision when their commutator is:",
  "o": [
   "As large as possible",
   "A negative number",
   "Equal to zero",
   "Equal to iℏ"
  ],
  "a": 2,
  "e": "[Â,B̂] = 0 means the operators commute (order doesn't matter), so the quantities are compatible and jointly measurable.",
  "src": "guide"
 },
 {
  "id": "qm-009",
  "cat": "qm",
  "topic": "Commutators",
  "diff": "hard",
  "t": "The canonical commutator of position and momentum is:",
  "o": [
   "[x̂, p̂] = 1",
   "[x̂, p̂] = ℏ/2",
   "[x̂, p̂] = 0",
   "[x̂, p̂] = iℏ"
  ],
  "a": 3,
  "e": "[x̂, p̂_x] = iℏ. Being non-zero, it makes position and momentum incompatible.",
  "src": "guide"
 },
 {
  "id": "qm-010",
  "cat": "qm",
  "topic": "Origin of uncertainty",
  "diff": "hard",
  "t": "In the operator formalism, the uncertainty principle Δx·Δp ≥ ℏ/2 arises because:",
  "o": [
   "The wave function Ψ is normalized",
   "A measurement always disturbs the particle",
   "Energy in the atom is quantized",
   "Position and momentum operators don't commute"
  ],
  "a": 3,
  "e": "The general bound ΔA·ΔB ≥ ½|⟨[Â,B̂]⟩| with [x̂,p̂] = iℏ gives Δx·Δp ≥ ℏ/2 — uncertainty comes from non-commuting operators.",
  "src": "guide"
 },
 {
  "id": "f-013",
  "cat": "foundations",
  "topic": "Speed calc",
  "diff": "easy",
  "t": "A cyclist covers 150 m in 10 s at steady speed. The average speed is:",
  "o": [
   "30 m/s",
   "15 m/s",
   "1.5 m/s",
   "150 m/s"
  ],
  "a": 1,
  "e": "Average speed = distance / time = 150 m ÷ 10 s = 15 m/s.",
  "src": "guide"
 },
 {
  "id": "f-014",
  "cat": "foundations",
  "topic": "Free fall",
  "diff": "medium",
  "t": "A stone is dropped from rest. Taking g = 9.8 m/s², its speed after 3.0 s is about:",
  "o": [
   "44 m/s",
   "15 m/s",
   "29 m/s",
   "9.8 m/s"
  ],
  "a": 2,
  "e": "From rest, v = g·t = 9.8 × 3.0 ≈ 29 m/s. (44 m is the distance, not the speed.)",
  "src": "guide"
 },
 {
  "id": "f-015",
  "cat": "foundations",
  "topic": "Unit conversion",
  "diff": "medium",
  "t": "Convert 72 km/h to metres per second:",
  "o": [
   "20 m/s",
   "200 m/s",
   "26 m/s",
   "7.2 m/s"
  ],
  "a": 0,
  "e": "Divide by 3.6: 72 ÷ 3.6 = 20 m/s.",
  "src": "guide"
 },
 {
  "id": "f-016",
  "cat": "foundations",
  "topic": "Constant acceleration",
  "diff": "medium",
  "t": "A car accelerates uniformly from rest at 4.0 m/s². Its speed after 5.0 s is:",
  "o": [
   "9.0 m/s",
   "40 m/s",
   "20 m/s",
   "10 m/s"
  ],
  "a": 2,
  "e": "v = a·t = 4.0 × 5.0 = 20 m/s (starting from rest).",
  "src": "guide"
 },
 {
  "id": "f-017",
  "cat": "foundations",
  "topic": "Average velocity",
  "diff": "hard",
  "t": "An object moves +8 m in the first 2 s and −2 m in the next 2 s. Its average velocity over the 4 s is:",
  "o": [
   "0 m/s",
   "5.0 m/s",
   "1.5 m/s",
   "2.5 m/s"
  ],
  "a": 2,
  "e": "Average velocity uses net displacement: (8 − 2) m ÷ 4 s = 6/4 = 1.5 m/s.",
  "src": "guide"
 },
 {
  "id": "f-018",
  "cat": "foundations",
  "topic": "Graphs",
  "diff": "medium",
  "t": "On a velocity–time graph, the area under the curve represents the:",
  "o": [
   "acceleration",
   "displacement",
   "average velocity",
   "instantaneous speed"
  ],
  "a": 1,
  "e": "Area = velocity × time = displacement. The slope (not area) would give acceleration.",
  "src": "guide"
 },
 {
  "id": "dy-015",
  "cat": "dynamics",
  "topic": "F = ma",
  "diff": "easy",
  "t": "What net force gives a 10 kg mass an acceleration of 3.0 m/s²?",
  "o": [
   "30 N",
   "13 N",
   "3.3 N",
   "3.0 N"
  ],
  "a": 0,
  "e": "F = m·a = 10 × 3.0 = 30 N.",
  "src": "guide"
 },
 {
  "id": "dy-016",
  "cat": "dynamics",
  "topic": "Weight",
  "diff": "medium",
  "t": "The weight of a 5.0 kg object near Earth's surface (g = 9.8 m/s²) is about:",
  "o": [
   "49 N",
   "9.8 N",
   "0.51 N",
   "5.0 N"
  ],
  "a": 0,
  "e": "Weight = m·g = 5.0 × 9.8 = 49 N. (Mass is 5.0 kg; weight is a force.)",
  "src": "guide"
 },
 {
  "id": "dy-017",
  "cat": "dynamics",
  "topic": "F = ma",
  "diff": "medium",
  "t": "A 1500 kg car accelerates at 2.0 m/s². The net driving force is:",
  "o": [
   "3.0 N",
   "750 N",
   "1500 N",
   "3000 N"
  ],
  "a": 3,
  "e": "F = m·a = 1500 × 2.0 = 3000 N.",
  "src": "guide"
 },
 {
  "id": "dy-018",
  "cat": "dynamics",
  "topic": "Terminal velocity",
  "diff": "hard",
  "t": "A constant 80 N force drives an object against drag F = −cv with c = 0.40 kg/s. The terminal speed is:",
  "o": [
   "0.005 m/s",
   "80 m/s",
   "32 m/s",
   "200 m/s"
  ],
  "a": 3,
  "e": "At terminal speed drag balances the drive: v = F/c = 80 ÷ 0.40 = 200 m/s.",
  "src": "guide"
 },
 {
  "id": "dy-019",
  "cat": "dynamics",
  "topic": "Net force",
  "diff": "medium",
  "t": "A 2.0 kg object feels 10 N to the right and 4.0 N to the left. Its acceleration is:",
  "o": [
   "3.0 m/s² right",
   "5.0 m/s² right",
   "2.0 m/s² right",
   "7.0 m/s² right"
  ],
  "a": 0,
  "e": "Net force = 10 − 4 = 6 N; a = F/m = 6 ÷ 2.0 = 3.0 m/s².",
  "src": "guide"
 },
 {
  "id": "dy-020",
  "cat": "dynamics",
  "topic": "2nd law",
  "diff": "medium",
  "t": "Doubling the net force on a fixed mass changes its acceleration how?",
  "o": [
   "It doubles",
   "It is unchanged",
   "It quadruples",
   "It halves"
  ],
  "a": 0,
  "e": "a = F/m, so with m fixed, a is proportional to F: double F → double a.",
  "src": "guide"
 },
 {
  "id": "dy-021",
  "cat": "dynamics",
  "topic": "Mass vs weight",
  "diff": "hard",
  "t": "An astronaut weighs 588 N on Earth (g = 9.8 m/s²). Their mass is:",
  "o": [
   "6.0 kg",
   "60 kg",
   "588 kg",
   "5760 kg"
  ],
  "a": 1,
  "e": "Mass = weight / g = 588 ÷ 9.8 = 60 kg (and is the same everywhere).",
  "src": "guide"
 },
 {
  "id": "dy-022",
  "cat": "dynamics",
  "topic": "Mass vs weight",
  "diff": "medium",
  "t": "Taken to the Moon (g ≈ 1.6 m/s²), an object's mass and weight:",
  "o": [
   "mass is unchanged, weight is smaller",
   "both are smaller",
   "both are unchanged",
   "mass is smaller, weight unchanged"
  ],
  "a": 0,
  "e": "Mass is an intrinsic amount of matter (unchanged); weight = mg drops because g is smaller.",
  "src": "guide"
 },
 {
  "id": "en-013",
  "cat": "energy",
  "topic": "Kinetic energy",
  "diff": "easy",
  "t": "The kinetic energy of a 2.0 kg ball moving at 3.0 m/s is:",
  "o": [
   "9.0 J",
   "6.0 J",
   "3.0 J",
   "18 J"
  ],
  "a": 0,
  "e": "E = ½mv² = ½ × 2.0 × 3.0² = ½ × 2.0 × 9 = 9.0 J.",
  "src": "guide"
 },
 {
  "id": "en-014",
  "cat": "energy",
  "topic": "Potential energy",
  "diff": "medium",
  "t": "How much potential energy does a 2.0 kg book gain when lifted 1.5 m? (g = 9.8 m/s²)",
  "o": [
   "20 J",
   "15 J",
   "3.0 J",
   "29 J"
  ],
  "a": 3,
  "e": "ΔE_pot = mgh = 2.0 × 9.8 × 1.5 ≈ 29 J.",
  "src": "guide"
 },
 {
  "id": "en-015",
  "cat": "energy",
  "topic": "Kinetic energy",
  "diff": "medium",
  "t": "A 1000 kg car travelling at 20 m/s has kinetic energy:",
  "o": [
   "100 kJ",
   "20 kJ",
   "200 kJ",
   "400 kJ"
  ],
  "a": 2,
  "e": "E = ½mv² = ½ × 1000 × 400 = 200 000 J = 200 kJ.",
  "src": "guide"
 },
 {
  "id": "en-016",
  "cat": "energy",
  "topic": "Conservation",
  "diff": "medium",
  "t": "A ball dropped from 20 m hits the ground at about (g = 9.8, ignoring air):",
  "o": [
   "40 m/s",
   "14 m/s",
   "20 m/s",
   "31 m/s"
  ],
  "a": 2,
  "e": "v = √(2gh) = √(2 × 9.8 × 20) = √392 ≈ 19.8 ≈ 20 m/s.",
  "src": "guide"
 },
 {
  "id": "en-017",
  "cat": "energy",
  "topic": "Work",
  "diff": "medium",
  "t": "How much work lifts a 10 kg box 2.0 m at steady speed? (g = 9.8 m/s²)",
  "o": [
   "20 J",
   "98 J",
   "196 J",
   "2.0 J"
  ],
  "a": 2,
  "e": "W = mgh = 10 × 9.8 × 2.0 = 196 J (work against gravity).",
  "src": "guide"
 },
 {
  "id": "en-018",
  "cat": "energy",
  "topic": "Conservation",
  "diff": "hard",
  "t": "A ball is thrown straight up at 10 m/s. It rises to a height of about (g = 9.8):",
  "o": [
   "10 m",
   "5.1 m",
   "2.5 m",
   "1.0 m"
  ],
  "a": 1,
  "e": "½mv² = mgh → h = v²/2g = 100 ÷ 19.6 ≈ 5.1 m.",
  "src": "guide"
 },
 {
  "id": "en-019",
  "cat": "energy",
  "topic": "Kinetic energy",
  "diff": "medium",
  "t": "If a car's speed triples, its kinetic energy becomes:",
  "o": [
   "unchanged",
   "9 times as large",
   "3 times as large",
   "6 times as large"
  ],
  "a": 1,
  "e": "E ∝ v², so ×3 speed gives ×3² = ×9 energy.",
  "src": "guide"
 },
 {
  "id": "en-020",
  "cat": "energy",
  "topic": "Work",
  "diff": "easy",
  "t": "A force does the most work on a moving object when it points:",
  "o": [
   "at right angles to motion",
   "opposite to the motion",
   "at 45° to the motion",
   "along the direction of motion"
  ],
  "a": 3,
  "e": "W = F·d·cosθ is largest at θ = 0 (force along the motion); zero at 90°.",
  "src": "guide"
 },
 {
  "id": "mo-013",
  "cat": "momentum",
  "topic": "Momentum calc",
  "diff": "easy",
  "t": "The momentum of a 3.0 kg object moving at 4.0 m/s is:",
  "o": [
   "1.3 kg·m/s",
   "7.0 kg·m/s",
   "12 kg·m/s",
   "24 kg·m/s"
  ],
  "a": 2,
  "e": "p = m·v = 3.0 × 4.0 = 12 kg·m/s.",
  "src": "guide"
 },
 {
  "id": "mo-014",
  "cat": "momentum",
  "topic": "Inelastic",
  "diff": "medium",
  "t": "A 2.0 kg cart at 5.0 m/s hits and sticks to a 3.0 kg cart at rest. Their common speed is:",
  "o": [
   "2.0 m/s",
   "1.0 m/s",
   "5.0 m/s",
   "2.5 m/s"
  ],
  "a": 0,
  "e": "Momentum: (2.0 × 5.0) = (2.0 + 3.0)·v' → v' = 10 ÷ 5 = 2.0 m/s.",
  "src": "guide"
 },
 {
  "id": "mo-015",
  "cat": "momentum",
  "topic": "Impulse",
  "diff": "medium",
  "t": "A 0.10 kg ball hits a wall at 5.0 m/s and bounces straight back at 5.0 m/s. Its momentum change has magnitude:",
  "o": [
   "0.25 kg·m/s",
   "0.50 kg·m/s",
   "0 kg·m/s",
   "1.0 kg·m/s"
  ],
  "a": 3,
  "e": "Δp = m(v_f − v_i) = 0.10(−5 − 5) = −1.0; magnitude 1.0 kg·m/s. (Reversal doubles it.)",
  "src": "guide"
 },
 {
  "id": "mo-016",
  "cat": "momentum",
  "topic": "Recoil",
  "diff": "hard",
  "t": "A 5.0 kg rifle fires a 10 g (0.010 kg) bullet at 500 m/s. The rifle's recoil speed is:",
  "o": [
   "2.0 m/s",
   "5.0 m/s",
   "1.0 m/s",
   "0.50 m/s"
  ],
  "a": 2,
  "e": "V_R = (m_B/m_R)·v_B = (0.010 ÷ 5.0) × 500 = 1.0 m/s (backwards).",
  "src": "guide"
 },
 {
  "id": "mo-017",
  "cat": "momentum",
  "topic": "Vector momentum",
  "diff": "medium",
  "t": "A 1500 kg car at +10 m/s and a 1000 kg car at −15 m/s. The total momentum is:",
  "o": [
   "0 kg·m/s",
   "15 000 kg·m/s",
   "30 000 kg·m/s",
   "−5000 kg·m/s"
  ],
  "a": 0,
  "e": "P = 1500(+10) + 1000(−15) = 15 000 − 15 000 = 0.",
  "src": "guide"
 },
 {
  "id": "mo-018",
  "cat": "momentum",
  "topic": "Inelastic",
  "diff": "medium",
  "t": "In a perfectly inelastic collision (objects stick together):",
  "o": [
   "momentum is conserved but the most kinetic energy is lost",
   "both momentum and kinetic energy are conserved",
   "kinetic energy is conserved but momentum is not",
   "neither momentum nor kinetic energy is conserved"
  ],
  "a": 0,
  "e": "Momentum is always conserved with no external force; sticking together loses the maximum possible kinetic energy.",
  "src": "guide"
 },
 {
  "id": "mo-019",
  "cat": "momentum",
  "topic": "Elastic 1D",
  "diff": "hard",
  "t": "An elastic head-on collision: a 4.0 m/s ball strikes an identical stationary ball. Afterward their speeds are:",
  "o": [
   "4.0 and 4.0 m/s",
   "0 and 4.0 m/s",
   "2.0 and 2.0 m/s",
   "−4.0 and 8.0 m/s"
  ],
  "a": 1,
  "e": "Equal masses exchange velocities, so the incoming ball stops and the other moves off at 4.0 m/s.",
  "src": "guide"
 },
 {
  "id": "mo-020",
  "cat": "momentum",
  "topic": "Vector momentum",
  "diff": "medium",
  "t": "A 0.50 kg ball moves at 6.0 m/s toward a stationary 1.5 kg ball. The system's total momentum is:",
  "o": [
   "9.0 kg·m/s",
   "12 kg·m/s",
   "3.0 kg·m/s",
   "1.0 kg·m/s"
  ],
  "a": 2,
  "e": "Only the moving ball has momentum: p = 0.50 × 6.0 = 3.0 kg·m/s.",
  "src": "guide"
 },
 {
  "id": "ro-010",
  "cat": "rotation",
  "topic": "v = ωr",
  "diff": "easy",
  "t": "A point 0.50 m from the axis rotates at ω = 4.0 rad/s. Its linear speed is:",
  "o": [
   "8.0 m/s",
   "0.50 m/s",
   "4.0 m/s",
   "2.0 m/s"
  ],
  "a": 3,
  "e": "v = ω·r = 4.0 × 0.50 = 2.0 m/s.",
  "src": "guide"
 },
 {
  "id": "ro-011",
  "cat": "rotation",
  "topic": "Moment of inertia",
  "diff": "medium",
  "t": "The moment of inertia of a 2.0 kg point mass 3.0 m from the axis is:",
  "o": [
   "6.0 kg·m²",
   "36 kg·m²",
   "12 kg·m²",
   "18 kg·m²"
  ],
  "a": 3,
  "e": "I = m·r² = 2.0 × 3.0² = 2.0 × 9 = 18 kg·m².",
  "src": "guide"
 },
 {
  "id": "ro-012",
  "cat": "rotation",
  "topic": "Rotational energy",
  "diff": "medium",
  "t": "A wheel with I = 0.20 kg·m² spins at ω = 10 rad/s. Its rotational kinetic energy is:",
  "o": [
   "10 J",
   "1.0 J",
   "20 J",
   "2.0 J"
  ],
  "a": 0,
  "e": "E = ½Iω² = ½ × 0.20 × 10² = ½ × 0.20 × 100 = 10 J.",
  "src": "guide"
 },
 {
  "id": "ro-013",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "hard",
  "t": "A skater with I = 4.0 kg·m² spins at 2.0 rad/s, then pulls in to I = 2.0 kg·m². Her new angular velocity is:",
  "o": [
   "2.0 rad/s",
   "4.0 rad/s",
   "8.0 rad/s",
   "1.0 rad/s"
  ],
  "a": 1,
  "e": "L = Iω is conserved: 4.0 × 2.0 = 2.0 × ω' → ω' = 8 ÷ 2 = 4.0 rad/s.",
  "src": "guide"
 },
 {
  "id": "ro-014",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "medium",
  "t": "Angular momentum L = Iω is conserved whenever there is no net external:",
  "o": [
   "force",
   "velocity",
   "mass",
   "torque"
  ],
  "a": 3,
  "e": "Since τ = dL/dt, zero net torque keeps L constant. (Zero net force conserves linear momentum.)",
  "src": "guide"
 },
 {
  "id": "os-013",
  "cat": "oscillations",
  "topic": "Frequency calc",
  "diff": "medium",
  "t": "A spring oscillator with k = 100 N/m and m = 4.0 kg has angular frequency:",
  "o": [
   "0.40 rad/s",
   "25 rad/s",
   "5.0 rad/s",
   "10 rad/s"
  ],
  "a": 2,
  "e": "ω = √(k/m) = √(100/4.0) = √25 = 5.0 rad/s.",
  "src": "guide"
 },
 {
  "id": "os-014",
  "cat": "oscillations",
  "topic": "Period",
  "diff": "medium",
  "t": "An oscillator with ω = 2π rad/s has a period of:",
  "o": [
   "1.0 s",
   "2.0 s",
   "6.3 s",
   "0.50 s"
  ],
  "a": 0,
  "e": "T = 2π/ω = 2π ÷ 2π = 1.0 s.",
  "src": "guide"
 },
 {
  "id": "os-015",
  "cat": "oscillations",
  "topic": "Frequency",
  "diff": "easy",
  "t": "An oscillation completes 20 cycles in 5.0 s. Its frequency is:",
  "o": [
   "20 Hz",
   "100 Hz",
   "0.25 Hz",
   "4.0 Hz"
  ],
  "a": 3,
  "e": "f = cycles / time = 20 ÷ 5.0 = 4.0 Hz.",
  "src": "guide"
 },
 {
  "id": "os-016",
  "cat": "oscillations",
  "topic": "SHM scaling",
  "diff": "hard",
  "t": "To double the natural frequency of a mass–spring system, the spring constant k must be:",
  "o": [
   "quadrupled",
   "halved",
   "doubled",
   "unchanged"
  ],
  "a": 0,
  "e": "ω = √(k/m) ∝ √k, so doubling ω needs k × 2² = 4× stiffer.",
  "src": "guide"
 },
 {
  "id": "os-017",
  "cat": "oscillations",
  "topic": "SHM scaling",
  "diff": "medium",
  "t": "Increasing the mass on a spring (k fixed) makes the oscillation:",
  "o": [
   "stop completely",
   "slower, with a lower frequency",
   "faster, with a higher frequency",
   "exactly the same"
  ],
  "a": 1,
  "e": "ω = √(k/m) decreases as m grows, so the oscillation slows down.",
  "src": "guide"
 },
 {
  "id": "os-018",
  "cat": "oscillations",
  "topic": "Period/frequency",
  "diff": "hard",
  "t": "An oscillator has period T = 0.50 s. Its frequency and angular frequency are:",
  "o": [
   "f = 2.0 Hz, ω ≈ 4.0 rad/s",
   "f = 2.0 Hz, ω ≈ 12.6 rad/s",
   "f = 0.5 Hz, ω ≈ 3.1 rad/s",
   "f = 4.0 Hz, ω ≈ 25 rad/s"
  ],
  "a": 1,
  "e": "f = 1/T = 2.0 Hz; ω = 2πf = 2π × 2.0 ≈ 12.6 rad/s.",
  "src": "guide"
 },
 {
  "id": "os-019",
  "cat": "oscillations",
  "topic": "Resonance",
  "diff": "medium",
  "t": "A structure is most at risk of large oscillations when a periodic force matches its:",
  "o": [
   "damping coefficient",
   "natural frequency",
   "total mass",
   "maximum amplitude"
  ],
  "a": 1,
  "e": "Resonance occurs when the driving frequency equals the natural frequency ω₀, building amplitude.",
  "src": "guide"
 },
 {
  "id": "wa-014",
  "cat": "waves",
  "topic": "v = λf",
  "diff": "easy",
  "t": "A wave has wavelength 2.0 m and frequency 50 Hz. Its speed is:",
  "o": [
   "100 m/s",
   "52 m/s",
   "0.04 m/s",
   "25 m/s"
  ],
  "a": 0,
  "e": "v = λ·f = 2.0 × 50 = 100 m/s.",
  "src": "guide"
 },
 {
  "id": "wa-015",
  "cat": "waves",
  "topic": "Light",
  "diff": "medium",
  "t": "Light (c = 3×10⁸ m/s) of frequency 5×10¹⁴ Hz has a wavelength of:",
  "o": [
   "150 nm",
   "500 nm",
   "600 nm",
   "60 nm"
  ],
  "a": 2,
  "e": "λ = c/f = 3×10⁸ ÷ 5×10¹⁴ = 6×10⁻⁷ m = 600 nm.",
  "src": "guide"
 },
 {
  "id": "wa-016",
  "cat": "waves",
  "topic": "Standing waves",
  "diff": "medium",
  "t": "A string fixed at both ends (L = 1.0 m) carries waves at 200 m/s. Its fundamental frequency is:",
  "o": [
   "50 Hz",
   "400 Hz",
   "200 Hz",
   "100 Hz"
  ],
  "a": 3,
  "e": "f₁ = v/2L = 200 ÷ 2.0 = 100 Hz.",
  "src": "guide"
 },
 {
  "id": "wa-017",
  "cat": "waves",
  "topic": "Harmonics",
  "diff": "hard",
  "t": "For that same string (L = 1.0 m, v = 200 m/s), the third harmonic (n = 3) has frequency:",
  "o": [
   "100 Hz",
   "150 Hz",
   "600 Hz",
   "300 Hz"
  ],
  "a": 3,
  "e": "fₙ = n·v/2L = 3 × 100 = 300 Hz.",
  "src": "guide"
 },
 {
  "id": "wa-018",
  "cat": "waves",
  "topic": "Period",
  "diff": "medium",
  "t": "A wave with period T = 0.020 s has a frequency of:",
  "o": [
   "0.02 Hz",
   "50 Hz",
   "20 Hz",
   "5.0 Hz"
  ],
  "a": 1,
  "e": "f = 1/T = 1 ÷ 0.020 = 50 Hz.",
  "src": "guide"
 },
 {
  "id": "wa-019",
  "cat": "waves",
  "topic": "v = λf",
  "diff": "medium",
  "t": "A wave speeds up entering a new medium while its frequency stays fixed. Its wavelength:",
  "o": [
   "stays the same",
   "decreases",
   "increases",
   "drops to zero"
  ],
  "a": 2,
  "e": "v = λf with f fixed: if v rises, λ must rise too.",
  "src": "guide"
 },
 {
  "id": "wa-020",
  "cat": "waves",
  "topic": "Wave energy",
  "diff": "hard",
  "t": "Doubling a wave's amplitude changes the energy it carries by a factor of:",
  "o": [
   "4",
   "1 (unchanged)",
   "2",
   "8"
  ],
  "a": 0,
  "e": "Wave energy ∝ amplitude², so ×2 amplitude gives ×4 energy.",
  "src": "guide"
 },
 {
  "id": "ql-015",
  "cat": "qlight",
  "topic": "Wien's law",
  "diff": "medium",
  "t": "An object at room temperature (T ≈ 290 K) emits most strongly near (b = 2.9×10⁻³ m·K):",
  "o": [
   "100 μm",
   "0.5 μm (visible)",
   "1 nm",
   "10 μm (infrared)"
  ],
  "a": 3,
  "e": "λ_max = b/T = 2.9×10⁻³ ÷ 290 = 1.0×10⁻⁵ m = 10 μm — infrared, so invisible.",
  "src": "guide"
 },
 {
  "id": "ql-016",
  "cat": "qlight",
  "topic": "Wien's law",
  "diff": "hard",
  "t": "A star's spectrum peaks at 290 nm. Its surface temperature is about (b = 2.9×10⁻³ m·K):",
  "o": [
   "290 K",
   "1000 K",
   "5800 K",
   "10 000 K"
  ],
  "a": 3,
  "e": "T = b/λ_max = 2.9×10⁻³ ÷ 290×10⁻⁹ = 1.0×10⁴ K.",
  "src": "guide"
 },
 {
  "id": "ql-017",
  "cat": "qlight",
  "topic": "Energy levels",
  "diff": "medium",
  "t": "The energy of the n = 2 level of hydrogen (E₁ = −13.6 eV) is:",
  "o": [
   "−3.4 eV",
   "−6.8 eV",
   "−1.5 eV",
   "−13.6 eV"
  ],
  "a": 0,
  "e": "Eₙ = −13.6/n² = −13.6 ÷ 4 = −3.4 eV.",
  "src": "guide"
 },
 {
  "id": "ql-018",
  "cat": "qlight",
  "topic": "Energy levels",
  "diff": "hard",
  "t": "The energy of the n = 3 level of hydrogen is:",
  "o": [
   "−3.40 eV",
   "−1.51 eV",
   "−13.6 eV",
   "−4.53 eV"
  ],
  "a": 1,
  "e": "Eₙ = −13.6/n² = −13.6 ÷ 9 ≈ −1.51 eV.",
  "src": "guide"
 },
 {
  "id": "ql-019",
  "cat": "qlight",
  "topic": "Photon energy",
  "diff": "hard",
  "t": "An electron drops from n = 2 to n = 1 in hydrogen. The emitted photon's energy is:",
  "o": [
   "13.6 eV",
   "3.4 eV",
   "1.9 eV",
   "10.2 eV"
  ],
  "a": 3,
  "e": "hf = E₂ − E₁ = (−3.4) − (−13.6) = 10.2 eV.",
  "src": "guide"
 },
 {
  "id": "ql-020",
  "cat": "qlight",
  "topic": "Black body",
  "diff": "medium",
  "t": "As a black body gets hotter, its total emitted power and its peak wavelength:",
  "o": [
   "power rises and the peak shifts shorter",
   "power falls and the peak shifts shorter",
   "power rises and the peak shifts longer",
   "both stay the same"
  ],
  "a": 0,
  "e": "Hotter bodies emit more total power and peak at shorter (bluer) wavelengths (Wien's law).",
  "src": "guide"
 },
 {
  "id": "ql-021",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "hard",
  "t": "A proton and an electron move at the same speed. Compared with the electron, the proton's de Broglie wavelength is:",
  "o": [
   "much shorter",
   "much longer",
   "exactly the same",
   "exactly double"
  ],
  "a": 0,
  "e": "λ = h/(mv): the proton is ~1800× heavier, so at equal speed its wavelength is far shorter.",
  "src": "guide"
 },
 {
  "id": "ql-022",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "medium",
  "t": "Doubling a particle's speed changes its de Broglie wavelength by a factor of:",
  "o": [
   "one (unchanged)",
   "one half",
   "four",
   "two"
  ],
  "a": 1,
  "e": "λ = h/(mv) ∝ 1/v, so doubling v halves the wavelength.",
  "src": "guide"
 },
 {
  "id": "qm-011",
  "cat": "qm",
  "topic": "Uncertainty calc",
  "diff": "hard",
  "t": "An electron's position is known to Δx = 2.0×10⁻¹⁰ m. The minimum uncertainty in momentum is (ℏ = 1.05×10⁻³⁴ J·s):",
  "o": [
   "2.6×10⁻¹⁰ kg·m/s",
   "5.3×10⁻²⁵ kg·m/s",
   "2.6×10⁻²⁵ kg·m/s",
   "1.3×10⁻²⁴ kg·m/s"
  ],
  "a": 2,
  "e": "Δp ≥ ℏ/(2Δx) = 1.05×10⁻³⁴ ÷ (4.0×10⁻¹⁰) ≈ 2.6×10⁻²⁵ kg·m/s.",
  "src": "guide"
 },
 {
  "id": "qm-012",
  "cat": "qm",
  "topic": "Normalization",
  "diff": "medium",
  "t": "The total probability ∫|Ψ|²dx over all space must equal:",
  "o": [
   "ℏ",
   "1",
   "the particle's energy",
   "0"
  ],
  "a": 1,
  "e": "Normalization: the particle is somewhere with certainty, so the probabilities sum to 1.",
  "src": "guide"
 },
 {
  "id": "qm-013",
  "cat": "qm",
  "topic": "Uncertainty",
  "diff": "medium",
  "t": "Which pair of quantities can NOT both be measured exactly at the same time?",
  "o": [
   "mass and speed",
   "energy and charge",
   "position and momentum",
   "force and time"
  ],
  "a": 2,
  "e": "Position and momentum are conjugate: Δx·Δp ≥ ℏ/2, so both cannot be exact simultaneously.",
  "src": "guide"
 },
 {
  "id": "qm-014",
  "cat": "qm",
  "topic": "Hermiticity",
  "diff": "hard",
  "t": "For a Hermitian operator, the expectation value ⟨Â⟩ is guaranteed to be:",
  "o": [
   "an imaginary number",
   "always negative",
   "a real number",
   "always zero"
  ],
  "a": 2,
  "e": "Hermitian operators have real expectation values — essential, since measurements yield real numbers.",
  "src": "guide"
 },
 {
  "id": "qm-015",
  "cat": "qm",
  "topic": "Commutators",
  "diff": "medium",
  "t": "If two operators commute ([Â,B̂] = 0), then their observables:",
  "o": [
   "must both equal zero",
   "always violate uncertainty",
   "can never be measured at all",
   "can be known exactly at the same time"
  ],
  "a": 3,
  "e": "A zero commutator means the quantities are compatible and jointly measurable to any precision.",
  "src": "guide"
 },
 {
  "id": "ex-m-a",
  "cat": "foundations",
  "topic": "Kinematics",
  "diff": "easy",
  "src": "exam",
  "t": "Kinematics studies…",
  "o": [
   "how an object moves.",
   "why an object moves."
  ],
  "a": 0,
  "e": "Kinematics describes how things move (position, velocity, acceleration). The 'why' (forces) is dynamics."
 },
 {
  "id": "ex-m-b",
  "cat": "dynamics",
  "topic": "Force",
  "diff": "easy",
  "src": "exam",
  "t": "A force…",
  "o": [
   "changes an object's state of motion.",
   "is linear in an object's speed."
  ],
  "a": 0,
  "e": "A force is anything that changes an object's state of motion. Only drag happens to be (roughly) linear in speed."
 },
 {
  "id": "ex-m-c",
  "cat": "foundations",
  "topic": "Velocity",
  "diff": "easy",
  "src": "exam",
  "t": "Velocity…",
  "o": [
   "has direction and magnitude.",
   "and speed are identical."
  ],
  "a": 0,
  "e": "Velocity is a vector (direction + magnitude); speed is just its magnitude, so they are not identical."
 },
 {
  "id": "ex-m-d",
  "cat": "dynamics",
  "topic": "Newton's laws",
  "diff": "medium",
  "src": "exam",
  "t": "Newton's laws…",
  "o": [
   "relate force and acceleration.",
   "apply everywhere and always.",
   "are integration techniques."
  ],
  "a": 0,
  "e": "They link force and acceleration. They are not universal — they fail near light speed and in accelerating frames."
 },
 {
  "id": "ex-m-e",
  "cat": "momentum",
  "topic": "Conservation laws",
  "diff": "medium",
  "src": "exam",
  "t": "Conservation laws apply to…",
  "o": [
   "velocity.",
   "mass."
  ],
  "a": 1,
  "e": "Mass (like energy, momentum, charge) is conserved. Velocity is not a conserved quantity."
 },
 {
  "id": "ex-m-f",
  "cat": "dynamics",
  "topic": "Galilean relativity",
  "diff": "medium",
  "src": "exam",
  "t": "When walking through a train, for someone outside…",
  "o": [
   "the person inside gets accelerated.",
   "your's and the train's speed add up."
  ],
  "a": 1,
  "e": "Galilean velocity addition: ground speed = train speed + walking speed. Walking at steady speed involves no acceleration."
 },
 {
  "id": "ex-m-g",
  "cat": "energy",
  "topic": "Potential energy",
  "diff": "medium",
  "src": "exam",
  "t": "An object's potential energy…",
  "o": [
   "is linear in the lifted height.",
   "is conserved."
  ],
  "a": 0,
  "e": "E_pot = mgh is proportional to height. Potential energy alone is not conserved — only the total mechanical energy is."
 },
 {
  "id": "ex-m-h",
  "cat": "dynamics",
  "topic": "Gravitation",
  "diff": "medium",
  "src": "exam",
  "t": "Newton's law of gravitation is…",
  "o": [
   "F⃗ = mg.",
   "also known as inverse square law."
  ],
  "a": 1,
  "e": "Universal gravitation F = Gm₁m₂/r² falls off as 1/r² (inverse-square). F = mg is only the near-surface approximation."
 },
 {
  "id": "ex-m-i",
  "cat": "energy",
  "topic": "Inclines",
  "diff": "medium",
  "src": "exam",
  "t": "When an object slides down a frictionless incline,…",
  "o": [
   "kinetic energy grows.",
   "its acceleration decreases."
  ],
  "a": 0,
  "e": "Acceleration is constant (g·sinθ) on a straight incline; the kinetic energy grows as the object speeds up."
 },
 {
  "id": "ex-m-j",
  "cat": "rotation",
  "topic": "Angular momentum",
  "diff": "medium",
  "src": "exam",
  "t": "Pulling your arms inwards on a spinning chair,…",
  "o": [
   "makes you turn faster.",
   "makes you turn slower."
  ],
  "a": 0,
  "e": "Angular momentum L = Iω is conserved; pulling in lowers I, so ω rises — you spin faster."
 },
 {
  "id": "ex-m-k",
  "cat": "momentum",
  "topic": "Elastic collisions",
  "diff": "medium",
  "src": "exam",
  "t": "Elastic collisions conserve…",
  "o": [
   "the total energy.",
   "kinetic energy."
  ],
  "a": 1,
  "e": "What defines an elastic collision is that kinetic energy is conserved. Total energy is conserved in every collision, so it doesn't distinguish them."
 },
 {
  "id": "ex-m-l",
  "cat": "dynamics",
  "topic": "Fictitious forces",
  "diff": "medium",
  "src": "exam",
  "t": "Fictitious forces…",
  "o": [
   "are conservative forces.",
   "appear in rotating systems."
  ],
  "a": 1,
  "e": "Rotating frames are accelerating, so fictitious forces (centrifugal, Coriolis) appear. They are not conservative forces."
 },
 {
  "id": "ps-f-1",
  "cat": "foundations",
  "topic": "Acceleration",
  "diff": "easy",
  "src": "style",
  "t": "Acceleration…",
  "o": [
   "is always caused by gravity.",
   "is the rate of change of velocity."
  ],
  "a": 1,
  "e": "a = dv/dt — any change in velocity (speeding up, slowing, or turning), not only gravity."
 },
 {
  "id": "ps-f-2",
  "cat": "foundations",
  "topic": "Displacement",
  "diff": "easy",
  "src": "style",
  "t": "A displacement…",
  "o": [
   "can be negative.",
   "is always positive."
  ],
  "a": 0,
  "e": "Displacement is a vector and carries a sign; distance is the non-negative one."
 },
 {
  "id": "ps-f-3",
  "cat": "foundations",
  "topic": "Free fall",
  "diff": "medium",
  "src": "style",
  "t": "In a vacuum, a heavy and a light object dropped together…",
  "o": [
   "land at the same time.",
   "land with the heavy one first."
  ],
  "a": 0,
  "e": "The mass cancels in a = g, so both fall identically when there is no air resistance."
 },
 {
  "id": "ps-f-4",
  "cat": "foundations",
  "topic": "Speed vs velocity",
  "diff": "easy",
  "src": "style",
  "t": "Average speed…",
  "o": [
   "is distance divided by time.",
   "can be negative."
  ],
  "a": 0,
  "e": "Speed is a non-negative scalar (distance/time); only velocity carries a sign."
 },
 {
  "id": "ps-f-5",
  "cat": "foundations",
  "topic": "Vectors",
  "diff": "medium",
  "src": "style",
  "t": "A quantity with both size and direction is…",
  "o": [
   "a scalar.",
   "a unit.",
   "a vector."
  ],
  "a": 2,
  "e": "Vectors (position, velocity, force) have direction; scalars (mass, speed, energy) do not."
 },
 {
  "id": "ps-d-1",
  "cat": "dynamics",
  "topic": "Newton's 3rd law",
  "diff": "medium",
  "src": "style",
  "t": "Newton's third-law force pairs…",
  "o": [
   "act on two different bodies.",
   "act on the same body."
  ],
  "a": 0,
  "e": "Action and reaction are equal and opposite but always act on different objects, so they never cancel on one body."
 },
 {
  "id": "ps-d-2",
  "cat": "dynamics",
  "topic": "Mass",
  "diff": "easy",
  "src": "style",
  "t": "Mass…",
  "o": [
   "is the same thing as weight.",
   "measures an object's inertia."
  ],
  "a": 1,
  "e": "Mass measures resistance to acceleration; weight is the gravitational force mg on that mass."
 },
 {
  "id": "ps-d-3",
  "cat": "dynamics",
  "topic": "Equilibrium",
  "diff": "medium",
  "src": "style",
  "t": "An object in equilibrium…",
  "o": [
   "has zero net force.",
   "must be at rest."
  ],
  "a": 0,
  "e": "Zero net force means zero acceleration — it can be at rest or moving at constant velocity."
 },
 {
  "id": "ps-d-4",
  "cat": "dynamics",
  "topic": "Drag",
  "diff": "medium",
  "src": "style",
  "t": "Air resistance on a falling body…",
  "o": [
   "stays constant.",
   "grows with its speed."
  ],
  "a": 1,
  "e": "Drag increases with speed, which is why a falling body approaches a terminal velocity."
 },
 {
  "id": "ps-d-5",
  "cat": "dynamics",
  "topic": "Terminal velocity",
  "diff": "medium",
  "src": "style",
  "t": "Terminal velocity is reached when…",
  "o": [
   "drag balances the driving force.",
   "the object stops moving."
  ],
  "a": 0,
  "e": "At terminal velocity the net force is zero (drag cancels gravity/drive), so the speed stays constant — not zero."
 },
 {
  "id": "ps-d-6",
  "cat": "dynamics",
  "topic": "2nd law",
  "diff": "easy",
  "src": "style",
  "t": "For a fixed mass, doubling the net force…",
  "o": [
   "doubles the acceleration.",
   "halves the acceleration."
  ],
  "a": 0,
  "e": "a = F/m, so acceleration is proportional to the net force."
 },
 {
  "id": "ps-e-1",
  "cat": "energy",
  "topic": "Work",
  "diff": "medium",
  "src": "style",
  "t": "A force does work only when…",
  "o": [
   "it acts along the motion.",
   "it is applied to an object."
  ],
  "a": 0,
  "e": "Work uses the component of force along the displacement; a perpendicular force does zero work."
 },
 {
  "id": "ps-e-2",
  "cat": "energy",
  "topic": "Kinetic energy",
  "diff": "medium",
  "src": "style",
  "t": "Kinetic energy…",
  "o": [
   "scales with the speed.",
   "scales with the speed squared."
  ],
  "a": 1,
  "e": "E = ½mv², so it depends on v²: doubling the speed quadruples the energy."
 },
 {
  "id": "ps-e-3",
  "cat": "energy",
  "topic": "Friction",
  "diff": "easy",
  "src": "style",
  "t": "Friction…",
  "o": [
   "dissipates energy as heat.",
   "conserves mechanical energy."
  ],
  "a": 0,
  "e": "Friction is non-conservative; it converts mechanical energy into heat."
 },
 {
  "id": "ps-e-4",
  "cat": "energy",
  "topic": "Conservation",
  "diff": "medium",
  "src": "style",
  "t": "Total mechanical energy is conserved when…",
  "o": [
   "any forces at all act.",
   "only conservative forces act."
  ],
  "a": 1,
  "e": "With non-conservative forces (friction, drag) present, mechanical energy is lost to heat."
 },
 {
  "id": "ps-e-5",
  "cat": "energy",
  "topic": "Potential energy",
  "diff": "easy",
  "src": "style",
  "t": "Doubling an object's height…",
  "o": [
   "quadruples it.",
   "doubles its potential energy."
  ],
  "a": 1,
  "e": "E_pot = mgh is linear in height, so twice the height is twice the energy."
 },
 {
  "id": "ps-m-1",
  "cat": "momentum",
  "topic": "Conservation",
  "diff": "medium",
  "src": "style",
  "t": "A system's total momentum…",
  "o": [
   "is conserved when no external force acts.",
   "is always conserved no matter what."
  ],
  "a": 0,
  "e": "Momentum is conserved only if the net external force is zero; an outside force changes it."
 },
 {
  "id": "ps-m-2",
  "cat": "momentum",
  "topic": "Inelastic",
  "diff": "easy",
  "src": "style",
  "t": "In an inelastic collision…",
  "o": [
   "momentum is lost.",
   "kinetic energy is lost."
  ],
  "a": 1,
  "e": "Momentum is always conserved (no external force); the inelastic case loses kinetic energy to heat and deformation."
 },
 {
  "id": "ps-m-3",
  "cat": "momentum",
  "topic": "Rockets",
  "diff": "medium",
  "src": "style",
  "t": "A rocket accelerates by…",
  "o": [
   "pushing against the air.",
   "expelling mass backwards."
  ],
  "a": 1,
  "e": "By Newton's third law it pushes exhaust gas backward; it works even in the vacuum of space."
 },
 {
  "id": "ps-m-4",
  "cat": "momentum",
  "topic": "Elastic 1D",
  "diff": "medium",
  "src": "style",
  "t": "Two equal masses collide elastically head-on (one at rest). Afterwards they…",
  "o": [
   "exchange velocities.",
   "move off together."
  ],
  "a": 0,
  "e": "Equal-mass elastic collisions swap velocities; moving off together would be perfectly inelastic."
 },
 {
  "id": "ps-m-5",
  "cat": "momentum",
  "topic": "Impulse",
  "diff": "medium",
  "src": "style",
  "t": "The impulse delivered to an object equals…",
  "o": [
   "its change in momentum.",
   "its change in kinetic energy."
  ],
  "a": 0,
  "e": "Impulse = force × time = change in momentum (the impulse–momentum theorem)."
 },
 {
  "id": "ps-r-1",
  "cat": "rotation",
  "topic": "Torque",
  "diff": "easy",
  "src": "style",
  "t": "Torque is…",
  "o": [
   "the rotational analogue of momentum.",
   "the rotational analogue of force."
  ],
  "a": 1,
  "e": "Torque turns things (τ = dL/dt), playing the role force does in straight-line motion."
 },
 {
  "id": "ps-r-2",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "medium",
  "src": "style",
  "t": "Angular momentum is conserved when…",
  "o": [
   "there is no net external force.",
   "there is no net external torque."
  ],
  "a": 1,
  "e": "τ = dL/dt, so zero net torque keeps L constant. (Zero net force conserves linear momentum.)"
 },
 {
  "id": "ps-r-3",
  "cat": "rotation",
  "topic": "Moment of inertia",
  "diff": "medium",
  "src": "style",
  "t": "A larger moment of inertia means it is…",
  "o": [
   "harder to change the rotation.",
   "easier to spin up quickly."
  ],
  "a": 0,
  "e": "Moment of inertia is rotational 'mass' — bigger I resists changes in spin."
 },
 {
  "id": "ps-r-4",
  "cat": "rotation",
  "topic": "v = ωr",
  "diff": "medium",
  "src": "style",
  "t": "On a rotating disk, a point farther from the axis has…",
  "o": [
   "a higher angular speed.",
   "a higher linear speed."
  ],
  "a": 1,
  "e": "All points share the same ω, but v = ωr grows with distance from the axis."
 },
 {
  "id": "ps-o-1",
  "cat": "oscillations",
  "topic": "Stiffness",
  "diff": "easy",
  "src": "style",
  "t": "A stiffer spring makes the oscillation…",
  "o": [
   "slower.",
   "faster."
  ],
  "a": 1,
  "e": "ω = √(k/m): larger k raises the frequency."
 },
 {
  "id": "ps-o-2",
  "cat": "oscillations",
  "topic": "Damping",
  "diff": "easy",
  "src": "style",
  "t": "Damping…",
  "o": [
   "increases its amplitude.",
   "removes energy from an oscillator."
  ],
  "a": 1,
  "e": "Damping (drag) drains energy, so the amplitude decays over time."
 },
 {
  "id": "ps-o-3",
  "cat": "oscillations",
  "topic": "Resonance",
  "diff": "medium",
  "src": "style",
  "t": "Resonance occurs when the driving frequency…",
  "o": [
   "matches the natural frequency.",
   "is far above the natural frequency."
  ],
  "a": 0,
  "e": "Driving at ω = ω₀ pumps energy in step each cycle, so the amplitude builds up."
 },
 {
  "id": "ps-o-4",
  "cat": "oscillations",
  "topic": "SHM",
  "diff": "medium",
  "src": "style",
  "t": "In simple harmonic motion, the acceleration is…",
  "o": [
   "constant in time.",
   "proportional to minus the displacement."
  ],
  "a": 1,
  "e": "m·z̈ = −kz: acceleration points back toward equilibrium, proportional to −z."
 },
 {
  "id": "ps-o-5",
  "cat": "oscillations",
  "topic": "Mass effect",
  "diff": "medium",
  "src": "style",
  "t": "Adding mass to the same spring makes it oscillate…",
  "o": [
   "more quickly.",
   "more slowly."
  ],
  "a": 1,
  "e": "ω = √(k/m) decreases as m grows, so the oscillation slows."
 },
 {
  "id": "ps-w-1",
  "cat": "waves",
  "topic": "What waves carry",
  "diff": "easy",
  "src": "style",
  "t": "A travelling wave transports…",
  "o": [
   "energy, not matter.",
   "matter along with it."
  ],
  "a": 0,
  "e": "The medium oscillates in place; only energy moves along the wave."
 },
 {
  "id": "ps-w-2",
  "cat": "waves",
  "topic": "Wave types",
  "diff": "easy",
  "src": "style",
  "t": "Sound in air is…",
  "o": [
   "a transverse wave.",
   "a longitudinal wave."
  ],
  "a": 1,
  "e": "Air is compressed and rarefied along the travel direction — longitudinal."
 },
 {
  "id": "ps-w-3",
  "cat": "waves",
  "topic": "v = λf",
  "diff": "medium",
  "src": "style",
  "t": "At fixed wave speed, raising the frequency makes the wavelength…",
  "o": [
   "longer.",
   "shorter."
  ],
  "a": 1,
  "e": "v = λf is fixed by the medium, so higher f forces shorter λ."
 },
 {
  "id": "ps-w-4",
  "cat": "waves",
  "topic": "Standing waves",
  "diff": "medium",
  "src": "style",
  "t": "On a string fixed at both ends, only certain frequencies…",
  "o": [
   "fit and form standing waves.",
   "are absorbed by the string."
  ],
  "a": 0,
  "e": "The ends must be nodes, so only wavelengths with k = nπ/L fit (the harmonics)."
 },
 {
  "id": "ps-w-5",
  "cat": "waves",
  "topic": "Nodes",
  "diff": "easy",
  "src": "style",
  "t": "A node of a standing wave is a point that…",
  "o": [
   "never moves.",
   "moves with the largest amplitude."
  ],
  "a": 0,
  "e": "Nodes sit where sin(kx) = 0, so the displacement there is always zero (antinodes move most)."
 },
 {
  "id": "ps-w-6",
  "cat": "waves",
  "topic": "Wave energy",
  "diff": "medium",
  "src": "style",
  "t": "The energy carried by a wave scales with…",
  "o": [
   "the amplitude squared.",
   "the amplitude."
  ],
  "a": 0,
  "e": "Power ∝ A², so doubling the amplitude carries four times the energy."
 },
 {
  "id": "ps-ql-1",
  "cat": "qlight",
  "topic": "Black body",
  "diff": "medium",
  "src": "style",
  "t": "A hotter black body glows…",
  "o": [
   "bluer (shorter peak wavelength).",
   "redder (longer peak wavelength)."
  ],
  "a": 0,
  "e": "Wien's law λ_max = b/T: higher T shifts the peak to shorter (bluer) wavelengths."
 },
 {
  "id": "ps-ql-2",
  "cat": "qlight",
  "topic": "Spectra",
  "diff": "medium",
  "src": "style",
  "t": "The light emitted by atoms forms…",
  "o": [
   "discrete spectral lines.",
   "a smooth continuous band."
  ],
  "a": 0,
  "e": "Electrons jump between discrete energy levels, so only specific photon energies (lines) are emitted."
 },
 {
  "id": "ps-ql-3",
  "cat": "qlight",
  "topic": "Energy levels",
  "diff": "medium",
  "src": "style",
  "t": "The Bohr energy levels of hydrogen are…",
  "o": [
   "negative, because the electron is bound.",
   "positive and freely chosen."
  ],
  "a": 0,
  "e": "Eₙ = −13.6/n² eV; the negative sign means the electron is bound (E = 0 is a free electron)."
 },
 {
  "id": "ps-ql-4",
  "cat": "qlight",
  "topic": "Duality",
  "diff": "easy",
  "src": "style",
  "t": "Light behaves as…",
  "o": [
   "both a wave and a particle.",
   "only a wave."
  ],
  "a": 0,
  "e": "Interference shows its wave nature; black-body and photon effects show its particle nature."
 },
 {
  "id": "ps-ql-5",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "medium",
  "src": "style",
  "t": "At the same speed, a heavier particle has…",
  "o": [
   "a longer de Broglie wavelength.",
   "a shorter de Broglie wavelength."
  ],
  "a": 1,
  "e": "λ = h/(mv): larger mass gives a smaller wavelength."
 },
 {
  "id": "ps-ql-6",
  "cat": "qlight",
  "topic": "Double slit",
  "diff": "hard",
  "src": "style",
  "t": "In the double-slit experiment, a single electron…",
  "o": [
   "interferes with itself.",
   "collides with other electrons.",
   "is split into two electrons."
  ],
  "a": 0,
  "e": "Even one electron at a time builds an interference pattern, so it is delocalized and passes through both slits."
 },
 {
  "id": "ps-qm-1",
  "cat": "qm",
  "topic": "Probability",
  "diff": "medium",
  "src": "style",
  "t": "The square of the wave function gives…",
  "o": [
   "the particle's energy.",
   "a probability density."
  ],
  "a": 1,
  "e": "|Ψ|² is the probability per unit length (or volume) of finding the particle."
 },
 {
  "id": "ps-qm-2",
  "cat": "qm",
  "topic": "Uncertainty",
  "diff": "medium",
  "src": "style",
  "t": "Heisenberg's uncertainty principle is…",
  "o": [
   "a fundamental limit of nature.",
   "a flaw in our instruments."
  ],
  "a": 0,
  "e": "It is built into quantum mechanics (non-commuting operators), not a measurement imperfection."
 },
 {
  "id": "ps-qm-3",
  "cat": "qm",
  "topic": "Uncertainty",
  "diff": "medium",
  "src": "style",
  "t": "Position and momentum…",
  "o": [
   "can both be measured exactly together.",
   "cannot both be known exactly at once."
  ],
  "a": 1,
  "e": "Δx·Δp ≥ ℏ/2: pinning one down perfectly makes the other completely uncertain."
 },
 {
  "id": "ps-qm-4",
  "cat": "qm",
  "topic": "Operators",
  "diff": "medium",
  "src": "style",
  "t": "In quantum mechanics, measurable quantities are represented by…",
  "o": [
   "operators.",
   "ordinary single numbers."
  ],
  "a": 0,
  "e": "Observables are Hermitian operators acting on the wave function (e.g. p̂ = −iℏ ∂/∂x)."
 },
 {
  "id": "ps-qm-5",
  "cat": "qm",
  "topic": "Normalization",
  "diff": "easy",
  "src": "style",
  "t": "The total probability of finding the particle anywhere equals…",
  "o": [
   "one.",
   "zero."
  ],
  "a": 0,
  "e": "∫|Ψ|²dx = 1 — the particle is certainly somewhere."
 }
];
