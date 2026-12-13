---
title: CRTO Review and Tips
description: My review of Zero-Point Security's CRTO certification, how I took my notes, the exam, and some tips that can be really useful.
date: '2026-12-13'
categories:
  - Review
tags:
  - crto
  - red-team
  - cobalt-strike
image: /assets/img/Anexos/CRTO%20POST-9.png
pin: true
---

## Español

### ¿Qué es el CRTO?
Como muchos ya saben, el CRTO de [Zero Point Security](https://www.zeropointsecurity.co.uk) es una certificación que se centra en Red Teaming. Todo el curso, tanto teoría como labs y vídeos, está diseñado por [Daniel Duggan](https://uk.linkedin.com/in/daniel-rastamouse-duggan) (aka. rastamouse).

#### Para quién está dirigida

Esta certificación está dirigida, bajo mi punto de vista, a aquellos que ya cuenten con una base de pentesting, hacking ético o conocimientos en Active Directory y que quieren dar el paso a Red Team ampliando su conocimiento en Adversary Simulation, TTPs, OPSEC, evasión de defensas, uso y configuración de un Command and Control...

¿Qué NO necesitas saber? Me copio de [este post](https://m3m16.github.io/posts/CRTO-Review-2026/#lo-que-no-necesitas) ya que es así literalmente xd:

- No necesitas experiencia previa con Cobalt Strike. El curso te lo enseña desde cero.
- No necesitas saber programar en C# o C++. Ayuda para entender el Artifact Kit, pero no es imprescindible.
- No necesitas la OSCP ni la CPTS. Son complementarias, no prerrequisitos.

#### Qué contenido tiene
Esta certificación va desde las bases de Red Team, el ciclo de vida de un ataque y law & compliance (solo aplica a Reino Unido en este caso) hasta abarcar una gran cantidad de ataques técnicos en entornos de Active Directory haciendo uso de un Command and Control, en este caso [Cobalt Strike](https://www.cobaltstrike.com/).

El curso cuenta con 22 módulos (24 en total, 2 de ellos para el examen y el Course completion) que contienen el contenido teórico-práctico necesario para continuar con el curso y hacer los laboratorios prácticos de cada módulo siguiendo ese contenido.

Casi todos los módulos que tienen laboratorio cuentan con un vídeo resolutivo hecho por rastamouse, los cuales me resultaron súper útiles cuando no entendía del todo el contenido, ya que son como un "tutorial" detallado.

Los laboratorios son la parte más entretenida de cada módulo, donde pones en práctica todo lo aprendido y te ayudarán a entender y practicar en profundidad los conceptos enseñados.

![](/assets/img/Anexos/CRTO%20POST.png)

El curso se centra en su plenitud en Active Directory y todo lo que conlleva desde el punto de vista de un ejercicio de Red Team, es decir, evasión de defensas de antivirus, configuración de Cobalt Strike, consideraciones OPSEC (es decir, no ser pillado por herramientas de defensa de amenazas o por el Blue Team xd)...

En mi caso, viniendo de la CPTS ya tenía una gran base de Active Directory; sin embargo, pude profundizar mucho más en él y aprender nuevos ataques como **ataques a Kerberos** (Constrained Delegation, Unconstrained Delegation, Service Name Substitution...), técnicas de **User Impersonation** que desconocía (token impersonation, process injection), **persistencia** tanto con usuarios de bajos privilegios como de altos privilegios en el dominio, ataques a **Active Directory Certificate Services** (este me gustó bastante ya que me parece muy útil y moderno) y, por supuesto, **evasión de defensas** y, bueno, hacer el mínimo ruido posible para no ser pillado por el Blue Team xd.

Me costó mucho entender bien cómo funciona Kerberos y sus tickets, pero mereció totalmente la pena. Recomiendo mucho rehacer todos sus labs hasta entender cómo funcionan y la utilidad de los tickets de Kerberos, sobre todo a la hora de movernos y vulnerar un entorno de Active Directory.

Sin ir más lejos, las habilidades que desarrollarás serán:

- Configuración y uso avanzado de Cobalt Strike (Malleable C2, Artifact Kit, Resource Kit)
- Evasión de defensas (Defender, AppLocker, AMSI, CLM)
- Movimiento lateral con técnicas OPSEC (SCShell, BOFs, tickets Kerberos)
- Abuso completo de Kerberos: Unconstrained/Constrained Delegation, RBCD, S4U2self, Diamond Tickets
- Abuso de ADCS (ESC1, ESC8, Golden Certificates)
- Saltos de confianza entre dominios y bosques (Parent-Child, Inbound, Outbound Trusts)
- Persistencia y post-explotación en entornos con monitorización activa

### Cómo tomé mis notas
Como siempre, usé Obsidian. Primero me leía todo el contenido y, si no lo entendía, tiraba de DeepSeek para que me lo explicara de manera que pudiera entenderlo. La estructura que seguía era la siguiente:

![](/assets/img/Anexos/CRTO%20POST-1.png)

Por cada módulo hacía un fichero en el que resumía el contenido, y arriba del todo ponía el cheatsheet de comandos.

![](/assets/img/Anexos/CRTO%20POST-3.png)

![](/assets/img/Anexos/CRTO%20POST-4.png)

Después, en los ficheros de "Lab", simplemente estaba el paso a paso del lab con una explicación sencilla.

![](/assets/img/Anexos/CRTO%20POST-2.png)

Y los **MP4** que se ven son simplemente los vídeos de resolución del curso de cada módulo respectivamente.

### El examen

![](/assets/img/Anexos/CRTO%20POST-5.png)

Realmente el examen fue muy entretenido y sabes que lo que va a entrar en él es algo que se da durante el curso sí o sí. Aun así, me gustó mucho porque no es copy-paste. En algunas cosas sí que puede serlo, como al montar el **Malleable Profile**, pero en otras tuve que "pensar fuera de la caja", aunque no tanto como en los exámenes de HackTheBox. Como sea, el examen es para aquellos que realmente han entendido el contenido del curso y han hecho todos los laboratorios.

En mi caso, suspendí en el primer intento por el OPSEC con 74/100 puntos. Debido a que fui con prisa, fallé muy pronto y me saltaron el antivirus y AppLocker en el foothold por un fallo en mis apuntes. Además, cuando estaba atascado tiraba todo tipo de comandos, aunque fueran ruidosos, por desesperación o prisa por terminar el examen, cuando el camino era por un sitio más obvio que, si entiendes el contenido, encontrarás sin dificultad.

Finalmente, pude aprobar el examen en el segundo intento después de hacerlo con más calma, haber mejorado mis apuntes y tener otro punto de vista para entenderlo todo.

El examen es muy entretenido y se siente muy satisfactorio una vez terminado. Necesitas un 85 de 100 para aprobar: son 50 puntos por comprometer el assessment que te piden y otros 50 de OPSEC. Como decía, si has entendido todo, practicado y tomado buenas notas, no es muy complicado, pero tienes que estar atento; yo caí en muchas cosas tontas por no estarlo. No tengas prisa, tienes tiempo de sobra.

El examen cambió hace unos meses y dura 24 horas repartidas en 7 días, es decir, puedes guardar el examen y el contador de 24 horas se pausará.

### Tips
- Los módulos que más importancia tuvieron para mí fueron el de **Defense Evasion** y el de **Kerberos Attacks**. Son módulos sumamente importantes tanto para el examen como para todo lo que aprenderás. Repite los labs de estos módulos todas las veces que necesites hasta entenderlos realmente.
- **Resume** el contenido. Sinceramente, algunos módulos contenían mucho texto teórico que me abrumaba y no entendía del todo. Te recomiendo usar la IA para resumir aquellos módulos que no entiendas o que te resulten más difíciles para no perder mucho tiempo.
- **Lo más importante es el OPSEC**. Estate muy atento cuando se mencione durante el curso. Verás partes como "este ataque es muy detectable...", "esto no es muy recomendable porque genera este log..." o del estilo. Incluso en los vídeos Daniel Duggan hace hincapié en esto y lo suele explicar; literalmente en algún vídeo decía "Cuando veas esto, nunca jamás tienes que...", así que muy atento. Al final, aprender a operar teniendo en cuenta las consideraciones OPSEC como si fuera un assessment real es lo que aporta muchísimo valor, y esto se ve reflejado en el examen.
- **Haz cheatsheets**. Un fichero con una breve descripción, los comandos para realizar el ataque con su salida esperada y una checklist siempre es útil. Yo mismo he publicado mis cheatsheets en formato web (p. ej. [Token Impersonation con Cobalt Strike](/cheatsheets/token-impersonation-cobalt-cheatsheet/)).
- **Configura el Malleable Profile** y tómate el tiempo necesario en hacerlo. Yo lo hice tal cual el laboratorio de práctica y no tuve ninguna alerta del antivirus.

### Opinión del CRTO
El curso está muy muy completo y aporta sin duda un gran valor por lo que cuesta (~400€). Además, el examen se va actualizando, o por lo menos sacaron una nueva versión hace un año en la que cambiaban ligeramente el contenido, añadiendo/cambiando los paths de ataque y añadiendo contenido como el módulo de "Malware Essentials". Eso hace que sea una certificación de Red Team súper útil, reconocida y actualizada, que en mi caso elegí antes que el [CRTP](https://www.alteredsecurity.com/adlab) o la [CAPE](https://academy.hackthebox.com/preview/certifications/htb-certified-active-directory-pentesting-expert). Aunque, de estas dos, me sigue pareciendo mucho mejor la CAPE.

### Próximos pasos
Después de finalmente adentrarme en el Red Team y profundizar en Active Directory, no estoy seguro de cuál será mi siguiente paso. Lo que más me llama la atención ahora es la seguridad ofensiva en IA, en la que podría empezar y especializarme con la certificación [COAE](https://academy.hackthebox.com/preview/certifications/htb-certified-offensive-ai-expert), que tiene muy buena pinta y sería mi tercera certificación de HackTheBox, plataforma a la que tengo muchísimo cariño y que nunca defrauda. Aunque, llegados a este punto, quizás lo que más me interese sea aprender sin tener que depender de certificaciones. No descarto el Bug Bounty o montarme laboratorios tochos en local para simplemente aprender y mejorar mis habilidades.

![](/assets/img/Anexos/CRTO%20POST-8.png)

![](/assets/img/Anexos/CRTO%20POST-6.png)

Quería agradecer a mi pareja, que ha tenido el tiempo y la paciencia de apoyarme durante todos estos meses hasta que finalmente conseguí aprobar el examen, al igual que ha hecho con el resto de certificaciones que me he sacado en este 2026. Gracias de corazón.

![](/assets/img/Anexos/CRTO%20POST-7.webp)

## English

### What is the CRTO?
As many of you already know, the CRTO from [Zero Point Security](https://www.zeropointsecurity.co.uk) is a certification focused on Red Teaming. The whole course (theory, labs and videos) is designed by [Daniel Duggan](https://uk.linkedin.com/in/daniel-rastamouse-duggan) (aka rastamouse).

#### Who It's For

In my view, this certification is aimed at people who already have a foundation in pentesting, ethical hacking or Active Directory and want to step into Red Teaming by expanding their knowledge of Adversary Simulation, TTPs, OPSEC, defense evasion, and using and configuring a Command and Control framework...

What do you NOT need to know? I'm borrowing this from [this post](https://m3m16.github.io/posts/CRTO-Review-2026/#lo-que-no-necesitas) because it's literally spot on xd:

- You don't need prior experience with Cobalt Strike. The course teaches it from scratch.
- You don't need to know how to code in C# or C++. It helps for understanding the Artifact Kit, but it isn't essential.
- You don't need the OSCP or the CPTS. They're complementary, not prerequisites.

#### What It Covers
This certification goes from Red Team fundamentals, the attack lifecycle and law & compliance (UK-only in this case) to a large number of technical attacks in Active Directory environments using a Command and Control framework, in this case [Cobalt Strike](https://www.cobaltstrike.com/).

The course has 22 modules (24 in total, 2 of them for the exam and Course completion), which contain the theoretical and practical content needed to progress through the course and complete each module's hands-on labs.

Almost every module with a lab includes a walkthrough video by rastamouse. I found them super helpful whenever I didn't fully understand the content, since they work like a detailed "tutorial".

The labs are the most fun part of each module: you put everything you've learned into practice, and they help you understand and practice the concepts in depth.

![](/assets/img/Anexos/CRTO%20POST.png)

The course is fully focused on Active Directory and everything that comes with it from a Red Team engagement perspective: antivirus evasion, Cobalt Strike configuration, OPSEC considerations (in other words, not getting caught by threat-defense tools or by the Blue Team xd)...

Coming from the CPTS, I already had a solid Active Directory foundation. Even so, I was able to go much deeper and learn new attacks such as **Kerberos attacks** (Constrained Delegation, Unconstrained Delegation, Service Name Substitution...), **User Impersonation** techniques I didn't know (token impersonation, process injection), **persistence** with both low- and high-privileged users in the domain, attacks on **Active Directory Certificate Services** (I really liked this one, I find it very useful and modern) and, of course, **defense evasion**, and making as little noise as possible so the Blue Team doesn't catch you xd.

It took me a long time to properly understand how Kerberos and its tickets work, but it was totally worth it. I strongly recommend redoing all of its labs until you understand how Kerberos tickets work and why they're so useful, especially for moving through and compromising an Active Directory environment.

In short, the skills you'll develop are:

- Advanced Cobalt Strike configuration and usage (Malleable C2, Artifact Kit, Resource Kit)
- Defense evasion (Defender, AppLocker, AMSI, CLM)
- Lateral movement with OPSEC-safe techniques (SCShell, BOFs, Kerberos tickets)
- Full Kerberos abuse: Unconstrained/Constrained Delegation, RBCD, S4U2self, Diamond Tickets
- ADCS abuse (ESC1, ESC8, Golden Certificates)
- Domain and forest trust hopping (Parent-Child, Inbound, Outbound Trusts)
- Persistence and post-exploitation in actively monitored environments

### How I Took My Notes
As always, I used Obsidian. I'd first read through all the content and, if I didn't understand something, I'd ask DeepSeek to explain it in a way I could follow. This is the structure I used:

![](/assets/img/Anexos/CRTO%20POST-1.png)

For each module I created a file summarizing the content, with the command cheatsheet at the very top.

![](/assets/img/Anexos/CRTO%20POST-3.png)

![](/assets/img/Anexos/CRTO%20POST-4.png)

The "Lab" files were simply a step-by-step of each lab with a short explanation.

![](/assets/img/Anexos/CRTO%20POST-2.png)

And the **MP4** files you can see are just the course's walkthrough videos for each module.

### The Exam

![](/assets/img/Anexos/CRTO%20POST-5.png)

The exam was really fun, and you know that whatever comes up has been taught during the course. Even so, I really liked it because it isn't copy-paste. Some parts can be, such as building the **Malleable Profile**, but in others I had to "think outside the box", though not as much as in HackTheBox exams. Either way, the exam is for those who have truly understood the course content and completed all the labs.

I failed my first attempt on OPSEC with 74/100 points. Because I rushed, I made a mistake early on and triggered the antivirus and AppLocker during the foothold due to an error in my notes. On top of that, whenever I got stuck I fired off all kinds of commands, even noisy ones, out of desperation or hurry to finish, when the path was somewhere much more obvious that you'll find without trouble if you understand the content.

In the end, I passed on my second attempt after taking it more calmly, improving my notes and getting a fresh perspective on everything.

The exam is very fun and feels really satisfying once you're done. You need 85 out of 100 to pass: 50 points for compromising the assessment objectives and another 50 for OPSEC. As I said, if you've understood everything, practiced and taken good notes, it isn't too hard, but you need to stay focused. I fell for a lot of silly things because I wasn't. Don't rush; you have plenty of time.

The exam changed a few months ago and now lasts 24 hours spread over 7 days, meaning you can save the exam and the 24-hour timer will pause.

### Tips
- The most important modules for me were **Defense Evasion** and **Kerberos Attacks**. They're extremely important both for the exam and for everything you'll learn. Repeat their labs as many times as you need until you truly understand them.
- **Summarize** the content. Honestly, some modules had a lot of theory that overwhelmed me and that I didn't fully understand. I recommend using AI to summarize the modules you don't understand or find hardest, so you don't waste too much time.
- **OPSEC is the most important thing**. Pay close attention whenever it's mentioned in the course. You'll see things like "this attack is very detectable...", "this isn't recommended because it generates this log..." and so on. Daniel Duggan stresses this in the videos too; in one of them he literally says "When you see this, you should never ever...", so stay sharp. In the end, learning to operate with OPSEC in mind as if it were a real engagement is what brings the most value, and the exam reflects that.
- **Build cheatsheets**. A file with a short description, the commands to perform the attack with their expected output, and a checklist is always useful. I've published my own cheatsheets on this site (e.g. [Token Impersonation with Cobalt Strike](/cheatsheets/token-impersonation-cobalt-cheatsheet/)).
- **Configure the Malleable Profile** and take the time you need to do it. I set it up exactly as in the practice lab and didn't get a single antivirus alert.

### My Opinion on the CRTO
The course is extremely complete and definitely offers great value for its price (~€400). The exam also keeps getting updated: at least, a new version came out a year ago with slightly changed content, adding/changing attack paths and adding material such as the "Malware Essentials" module. That makes it a very useful, recognized and up-to-date Red Team certification, which I chose over the [CRTP](https://www.alteredsecurity.com/adlab) and the [CAPE](https://academy.hackthebox.com/preview/certifications/htb-certified-active-directory-pentesting-expert). Of those two, though, I still think the CAPE is much better.

### Next Steps
Having finally stepped into Red Teaming and gone deeper into Active Directory, I'm not sure what my next step will be. What interests me most right now is offensive AI security, which I could start and specialize in with the [COAE](https://academy.hackthebox.com/preview/certifications/htb-certified-offensive-ai-expert) certification. It looks really good and would be my third HackTheBox certification, a platform I'm very fond of and that never disappoints. That said, at this point what interests me most may be learning without depending on certifications. I'm not ruling out Bug Bounty or building big local labs just to learn and improve my skills.

![](/assets/img/Anexos/CRTO%20POST-8.png)

![](/assets/img/Anexos/CRTO%20POST-6.png)

I want to thank my partner, who has had the time and patience to support me throughout all these months until I finally passed the exam, just as they did with the rest of the certifications I earned in 2026. Thank you from the bottom of my heart.

![](/assets/img/Anexos/CRTO%20POST-7.webp)
