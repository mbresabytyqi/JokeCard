Testi 1 — App.jsx, JSX dhe return

Çka është App në React?
App ne React eshte parenti ku i thirrim componentat tjer qe i dergojm
Pse komponenti përdor return?
per te kthyer nje rezulatta
Pse JSX duhet me pas një parent element?
per me komuniku me props elemente me child

Testi 2 — Variablat brenda JSX

Pse përdorim {} në JSX?
Per me shkru JS code brenda JSx
Çka shfaq {studentName} në ekran?
e shfaq vleren qe ne e shkruajm ne input
Cili është dallimi mes Hello studentName dhe Hello {studentName}?
dallimi eshte me {} na jep vleren qe e ne e shkruajm e pa {} na shfaq si tekst

Testi 3 — Komponentët dhe import/export

Pse e ndajmë UI-në në komponentë?
per me pas komunikim parent/child, me organizu kodin me mir
Çka bën export default Header?
e ben export komponenten Header(lojiken qe e kemi shkruatur)
Çka ndodh nëse përdorim <Header /> pa e importuar?
na shfaqet errorr sepse nuk e nje Header

Testi 4 — Props

Çka janë props?
props jane te dhena qe parent component ja dergon child
Kush i dërgon props: parent apo child?
parent
Pse props e bëjnë komponentin reusable?
sepse me props ne mujm me dergu vlera te ndryshme te njejtit komponent pa e ndryshu vleren e tij

Testi 5 — Destructuring Props

Çka do të thotë destructuring?
destructurin e zberthejm objektin ose array me i marr vlerat direkt
Cili është dallimi mes props.title dhe title?
props.title e shkruj nese nuk e bejm destructuring
title kur e bejm destructuring
A duhet me ndryshu parent component kur bëjmë destructuring te child?
jo

Testi 6 — JokeCard Component

Çka është JokeCard?
Joke Card eshte nje komponent ne te cilen kemi shkruatur disa jokes,
Çfarë props merr JokeCard?
setup, punchlines, saveJoke, isSaved
Çka ndodh nëse nuk ia dërgojmë një prop?
vlera e tij behet undefined

Testi 7 — setup dhe punchline

Pse e ndamë joke në setup dhe punchline?
per me i nda vlerat e tyre psh pytjw pergjige
Kush i dërgon setup dhe punchline?
parenti
Pse mundemi me shkru {setup} në vend të {props.setup}?
sepse te jokeCard e kemi ba destrucuring

Testi 8 — Events në React

Çka është një event në React?
eventti ne react nje veprim i joni psh onclixk
Pse shkruajmë onClick dhe jo onclick?
ne Jsx e shrkuajm onClik me dallu qe eshte jsx CamelCase
Pse shkruajmë onClick={handleLike} dhe jo onClick={handleLike()}?
sepse onClick={handleLike} nje her e therret masnej React e ekzekuron

Testi 9 — useState

Çka është state në React?
State është memorie e komponentit që ruan vlera që mund të ndryshojnë gjatë kohës
Çka bën setLikes(likes + 1)?
e rrit vleren e likes +1
Pse UI ndryshon kur ndryshon state?

Testi 10 — Conditional Rendering

Çka është conditional rendering?
Çka bën !showPunchline?
Çka do të thotë {showPunchline && <p>{punchline}</p>}?

Testi 11 — Input dhe onChange

Çka na jep event.target.value?
vleren qe e shkruajm
Pse përdorim onChange te input-i?
Sepse onChange na lejon me kap çdo ndryshim në input sa herë që përdoruesi shkruan ose fshin diçka.
Çka ndodh në ekran kur përdoruesi shkruan emrin?
React e kap çdo shkronjë që shkruhet
vlera ruhet në state (nëse është i lidhur me state)
UI përditësohet menjëherë (real-time
Testi 12 — StudentForm si Child Component

Pse krijuam StudentForm.jsx?
Ku jeton studentName state?
A e ndryshon StudentForm state direkt, apo e thërret funksionin e parent-it?

Testi 13 — .map() dhe lista e jokes

Pse i vendosëm jokes në një array?
Çka bën .map() në React?
Pse React kërkon key kur shfaqim lista?

Testi 14 — Save Joke dhe Parent/Child Communication

Ku jeton savedJokes state?
Pse ia dërgojmë onSave komponentit JokeCard?
Çka ndodh kur child component klikon butonin Save?
