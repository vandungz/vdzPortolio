```

%-------------------------
% Resume in Latex
% Author : Jake Gutierrez
% Based off of: https://github.com/sb2nov/resume
% License : MIT
%------------------------

\documentclass[letterpaper,11pt]{article}

\usepackage{latexsym}
\usepackage[empty]{fullpage}
\usepackage{titlesec}
\usepackage{marvosym}
\usepackage[usenames,dvipsnames]{color}
\usepackage{verbatim}
\usepackage{enumitem}
\usepackage[hidelinks]{hyperref}
\usepackage{fancyhdr}
\usepackage[english]{babel}
\usepackage{tabularx}
\input{glyphtounicode}

\pagestyle{fancy}
\fancyhf{} % clear all header and footer fields
\fancyfoot{}
\renewcommand{\headrulewidth}{0pt}
\renewcommand{\footrulewidth}{0pt}

% Adjust margins
\addtolength{\oddsidemargin}{-0.5in}
\addtolength{\evensidemargin}{-0.5in}
\addtolength{\textwidth}{1in}
\addtolength{\topmargin}{-.5in}
\addtolength{\textheight}{1.0in}

\urlstyle{same}

\raggedbottom
\raggedright
\setlength{\tabcolsep}{0in}

% Sections formatting
\titleformat{\section}{
  \vspace{-4pt}\scshape\raggedright\large
}{}{0em}{}[\color{black}\titlerule \vspace{-5pt}]

% Ensure that generate pdf is machine readable/ATS parsable
\pdfgentounicode=1

%-------------------------
% Custom commands
\newcommand{\resumeItem}[1]{
  \item\small{
    {#1 \vspace{-2pt}}
  }
}

\newcommand{\resumeSubheading}[4]{
  \vspace{-2pt}\item
    \begin{tabular*}{0.97\textwidth}[t]{l@{\extracolsep{\fill}}r}
      \textbf{#1} & #2 \\
      \textit{\small#3} & \textit{\small #4} \\
    \end{tabular*}\vspace{-7pt}
}

\newcommand{\resumeSubSubheading}[2]{
    \item
    \begin{tabular*}{0.97\textwidth}{l@{\extracolsep{\fill}}r}
      \textit{\small#1} & \textit{\small #2} \\
    \end{tabular*}\vspace{-7pt}
}

\newcommand{\resumeProjectHeading}[2]{
    \item
    \begin{tabular*}{0.97\textwidth}{l@{\extracolsep{\fill}}r}
      \small#1 & #2 \\
    \end{tabular*}\vspace{-7pt}
}

\newcommand{\resumeSubItem}[1]{\resumeItem{#1}\vspace{-44pt}}

\renewcommand\labelitemii{$\vcenter{\hbox{\tiny$\bullet$}}$}

\newcommand{\resumeSubHeadingListStart}{\begin{itemize}[leftmargin=0.15in, label={}]}
\newcommand{\resumeSubHeadingListEnd}{\end{itemize}}
\newcommand{\resumeItemListStart}{\begin{itemize}}
\newcommand{\resumeItemListEnd}{\end{itemize}\vspace{-5pt}}

%-------------------------------------------
%%%%%%  RESUME STARTS HERE  %%%%%%%%%%%%%%%%%
\begin{document}

%----------HEADING----------
\begin{center}
    \textbf{\Huge \scshape Nguyen Van Dung} \\ \vspace{1pt}
    \small \href{mailto:dungz.work@gmail.com}{\underline{dungz.work@gmail.com}} $|$
    \href{https://linkedin.com/in/vandungz}{\underline{linkedin.com/in/vandungz}} $|$
    \href{https://github.com/vandungz}{\underline{github.com/vandungz}}
\end{center}

%-----------SUMMARY / OBJECTIVE-----------
\section{Professional Summary}
\resumeSubHeadingListStart
  \item\small{
    Software Engineering graduate with hands-on experience building responsive web interfaces, integrating APIs, and testing user flows. I have worked independently and in small teams on client and personal projects. Open to early-career opportunities where I can contribute to real projects and build new skills.
  }
\resumeSubHeadingListEnd

%-----------EXPERIENCE-----------
\section{Professional Experience}
\resumeSubHeadingListStart
  \resumeSubheading
    {Thanh Cong Energy corporate}{}
    {Freelance Frontend Developer (3-person team)}{09/2026}
    \resumeItemListStart
      \resumeItem{Built responsive Vietnamese and English frontends for the company website and CMS using \textbf{React, TypeScript, and Vite}.}
      \resumeItem{Integrated Services CRUD APIs, added Admin/Editor route guards, and connected the dashboard and audit log to live updates via \textbf{Server-Sent Events (SSE)}.}
      \resumeItem{Built the careers pages and application form, and tested form validation and admin workflows with \textbf{Mock Service Worker (MSW)}.}
    \resumeItemListEnd

  \resumeSubheading
    {Nutein || \enspace{\normalfont\small\href{https://www.nutein.vn/}{\underline{nutein.vn}}}}{Da Nang, Vietnam}
    {Freelance Frontend Developer / Designer (2-person team)}{07/2026 -- 08/2026}
    \resumeItemListStart
      \resumeItem{Built responsive product, checkout, contact, and account pages with \textbf{React, TypeScript, and Tailwind CSS}.}
      \resumeItem{Integrated existing backend services for product content, cart, checkout, and contact forms.}
    \resumeItemListEnd

  \resumeSubheading
    {Kyanon Digital}{Da Nang, Vietnam}
    {Frontend Engineer Intern}{04/2026 -- 07/2026}
    \resumeItemListStart
      \resumeItem{Collaborated within a cross-functional Agile team to develop an enterprise application using \textbf{ReactJS}, aligning UI behavior with server-side data requirements.}
      \resumeItem{Implemented modular and reusable UI components with \textbf{TypeScript} and \textbf{Tailwind CSS} for data dashboards and project setup workflows.}
      \resumeItem{Implemented frontend authentication and application state flows within the enterprise application.}
      \resumeItem{Configured \textbf{Mock Service Worker (MSW)} and an offline fallback engine to support development and integration workflows when backend services were unavailable.}
    \resumeItemListEnd
\resumeSubHeadingListEnd

%-----------PROJECTS-----------
\section{Personal Projects}
\resumeSubHeadingListStart
\resumeProjectHeading
  {\textbf{Football Life -- AI-Assisted Personal Project |} \enspace\href{https://rtgfootball.vercel.app}{\underline{rtgfootball.vercel.app}}}{In Progress}
  \resumeItemListStart
    \resumeItem{Built and deployed a football career simulation web app using \textbf{Next.js, TypeScript, and Supabase}, with coding assistance from \textbf{Claude and Codex}.}
    \resumeItem{Features include wheel-based gameplay, season progression, and career saves.}
  \resumeItemListEnd
  \resumeProjectHeading
    {\textbf{OneArtist - Artist Portfolio Platform |} \enspace\href{https://one-artist.vercel.app/}{\underline{one-artist.vercel.app}}}{01/2026 -- 02/2026}
    \resumeItemListStart
        \resumeItem{Translated a portfolio design into reusable, responsive web interfaces.}
    \resumeItemListEnd
\resumeSubHeadingListEnd

%-----------TECHNICAL SKILLS-----------
\section{Technical Skills}
\begin{itemize}[leftmargin=0.15in, label={}]
  \small{\item{
    \textbf{Languages/Frontend}{: HTML5, CSS3, JavaScript (ES6+), TypeScript, React, Next.js, Tailwind CSS, Responsive Design.} \\
    \textbf{Tools \& Methodologies}{: Git, GitHub/GitLab, Agile, VS Code, Figma, Mock Service Worker (MSW), AI coding tools (Claude, Codex).} \\
  }}
\end{itemize}

%-----------EDUCATION-----------
\section{Education}
\resumeSubHeadingListStart
  \resumeSubheading
    {Duy Tan University -- International School (CMU Program)}{Da Nang, Vietnam}
    {\textup{Bachelor in Software Engineering \; |\; GPA: 3.59/4.0 (Graduated)}} {\textup{2022 -- 2026}}
  \resumeItemListStart
    \resumeItem{Relevant coursework: Web Development, Software Engineering, UI/UX Design.}
  \resumeItemListEnd
\resumeSubHeadingListEnd

%-----------LANGUAGES / OTHER-----------
\section{Languages}
\resumeSubHeadingListStart
  \resumeProjectHeading{\textbf{English (TOEIC)}: Reading 390 \;|\; Listening 420 \;(\textbf{Overall 810})}{}
\resumeSubHeadingListEnd
%-------------------------------------------
\end{document}

```