# IT110 documentation companion
## Architecture
Local editor → Git commits → public GitHub repository → Vercel Vite build → static assets over HTTPS → browser renders React. No database. Theme preference is stored locally; contact form prepares mailto draft, not a sent message.
## Site map
Home → About → Skills → Projects → Contact; persistent navigation and footer links. Single page with section anchors.
## Wireframes
Desktop: sticky header, two-column hero (text left/photo right), two-column about and skills, three project cards, two-column contact, footer. Tablet: two project columns, collapsible navigation. Phone: single-column sections and hamburger navigation. Capture actual wireframes and final screenshots separately.
## Feature rationale
Hero and About: semantic HTML/React communicate identity and education; Skills: CSS Grid and tags make abilities scannable; Projects: reusable React cards with images and real links demonstrate work; Contact: HTML validation and JavaScript mailto allow communication without a backend; Navigation: React state and anchors make sections accessible; Theme: React state, CSS variables and localStorage retain preference; Reveal: IntersectionObserver and CSS animation respect reduced motion; Resume: HTML download enables offline review; Footer: semantic footer and social links; SEO: title, description and semantic headings; accessibility: labels, focus, skip link, alt text. These support CO1 design and technology. GitHub/Vercel support CO2. Screenshots and tests support CO3.
## Suggested genuine commits over several days
1. Initialize React Vite project and ignore generated files
2. Add semantic page shell and metadata
3. Personalize hero and profile photograph
4. Add educational background and career goals
5. Update verified technical skills
6. Add real project screenshots and descriptions
7. Connect project repositories and demos
8. Refine mobile navigation and keyboard behavior
9. Improve light and dark theme contrast
10. Add resume and verified social links
11. Configure and test email draft form
12. Fix responsive and accessibility issues found in testing
13. Document setup and production deployment
Only commit actual changes; do not fabricate history.
## Documentation chapters
Introduction: audience, scope, career benefits. Requirements: FR-01 identity, FR-02 navigation, FR-03 three projects, FR-04 contact, FR-05 theme, FR-06 resume, FR-07 skills/social; NFR-01 responsive 360–1920px, NFR-02 load within 3 seconds on defined 4G test, NFR-03 browser compatibility, NFR-04 accessibility. System design: architecture, sitemap, wireframes, palette, breakpoints. Implementation: folder tree and feature rationale above. Version control/deployment: actual commits and release URL/date. Testing: actual outcomes and issue log. Conclusion: learning, limitations and future improvements.
## Test checklist (all pending)
| ID | Requirement | Test / expected result | Actual | Status |
|---|---|---|---|---|
| TC01 | FR-01 | Home shows correct name and photo | | Pending |
| TC02 | FR-02 | All anchors work; mobile menu closes; Escape works | | Pending |
| TC03 | FR-03 | Three real projects; all source/demo URLs open | | Pending |
| TC04 | FR-04 | Invalid form blocked; valid form prepares email draft | | Pending |
| TC05 | FR-05 | Toggle theme and reload; preference retained | | Pending |
| TC06 | FR-06 | Actual resume downloads and opens | | Pending |
| TC07 | FR-07 | Skills visible and social links correct | | Pending |
| TC08 | NFR-01 | 360, 390, 768, 1366, 1920px no overflow | | Pending |
| TC09 | NFR-02 | Measure load on documented 4G conditions | | Pending |
| TC10 | NFR-03 | Chrome, Edge, Firefox, Safari; no console errors | | Pending |
| TC11 | NFR-04 | Keyboard, alt text, 4.5:1 normal text contrast, reduced motion | | Pending |
Record Lighthouse mobile performance, accessibility, best practices and SEO scores; record actual issue, cause, fix and retest. Check deployed URL matches latest production commit.
## Screenshots
Desktop and phone homepage, open mobile menu, both themes, about/skills, three projects, contact validation, GitHub public repository and commit history, Vercel successful deployment, Lighthouse. Label figures. Template appendix: desktop and phone screenshots on one page; other figures in relevant chapters.
## References to consult
https://react.dev/learn ; https://vite.dev/guide/ ; https://developer.mozilla.org/ ; https://docs.github.com/ ; https://vercel.com/docs . Add actual sources and image credits in APA 7.
