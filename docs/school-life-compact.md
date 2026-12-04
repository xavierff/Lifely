# Compact School Life
## Design contract
Occupation → School life → Teacher / Classmates / Grades & exams / School activities / School circle / School memories. Each row opens a short detail view, with a local back control; the existing app-level Back returns to the originating tab. The existing exam, club, classmate, election and project mechanics are reused. No additional primary navigation tab or cloned competitor assets. Dark mode follows the shared palette. Former students can reach School memories from Occupation and Activities.

## Simulation contract
The primary and secondary teacher each have a deterministic original name, one of four personalities and a saved relationship bond. One teacher interaction per year spends an ordinary action. A former teacher remains in the life’s record after graduation. Exams use the existing adaptive three-question system; averages summarize completed results (current school stage for students, all retained results for alumni), not fabricated report cards. School popularity uses the existing school-social visibility metric, and the knowledge meter is separate from grades. Uninitialized popularity and exam averages display a dash.

## Verification
New engine tests cover action consumption, annual gating, distinct stage histories, save round trips, actual exam results, validation and age eligibility. Browser tests cover the new compact menu and save/reload. The physical-device usability check is still required; the app remains on the draft branch until CI completes. Teacher interaction text is currently English; detailed subject-by-subject annual report cards and teacher-specific story arcs are future work.
