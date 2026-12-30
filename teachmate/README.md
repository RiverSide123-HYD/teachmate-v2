# Teachmate

A Vite + React demo for lesson-based classroom assessments.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite.

Teacher demo password: `demo`.

## Teacher workflow
- Log in as a teacher and select a class and subject.
- Each subject has at least three hardcoded lessons.
- Select a lesson and create an assessment from that lesson's question bank only.
- Review/edit questions, approve the assessment, then assign it to the selected class.
- Print the student question paper or a separate answer-key copy.

## Student workflow
- Log out and use Student login for the assigned class.
- Enter a student name, open the assigned assessment, answer and submit it.

## Demo data note
This version stores assessments, assignments and submissions in the browser's localStorage. The teacher and student demo flows must therefore be tested in the same browser. It is not multi-device synchronization or production authentication.
