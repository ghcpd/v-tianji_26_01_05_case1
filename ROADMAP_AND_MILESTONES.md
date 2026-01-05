# Frontend Todo Application – Roadmap & Milestone Planning

## Executive Summary

This document outlines a structured roadmap for the Roadmap & Milestone Tracker application. The project is **functionally operational** but shows signs of organic, uncoordinated growth. This roadmap establishes clear phases to align contributors around shared priorities, resolve architectural inconsistencies, and prepare the codebase for sustainable scaling.

---

## Why Roadmaps & Milestones Matter Now

### Current State Assessment

The project exhibits characteristics typical of early-stage software that has evolved without explicit coordination:

1. **Mixed architectural patterns**: Dual state management approaches (Pinia stores + Vue reactive objects)
2. **Dual HTTP clients**: Both axios and native fetch used inconsistently
3. **UI library blend**: Element Plus + Tailwind coexisting without clear separation of concerns
4. **Feature-service mismatch**: API services (roadmaps, milestones) defined but UI doesn't fully consume them
5. **Limited contribution guidance**: Contributing guidelines exist but don't address structural decisions or coding patterns

### Why Coordination Is Urgent

Without a roadmap, contributors may:
- Duplicate effort (someone might rewrite state management while another refactors services)
- Introduce conflicting patterns (new features might reinforce inconsistencies)
- Block parallel work (lack of clarity on who owns which layers)
- Accumulate technical debt that becomes expensive to resolve later

**A roadmap addresses this by:**
- Making architectural decisions explicit and sequenced
- Enabling parallel work by clearly defining boundaries and dependencies
- Reducing surprises in code review and merge conflicts
- Creating a shared language for discussing tradeoffs

---

## Milestone Structure (3 Phases)

### **Phase 1: Foundation Alignment (Weeks 1–3)**
**Purpose**: Stabilize and standardize the codebase before adding features.

**Goal**: Establish a single, consistent architectural pattern that all contributors follow.

#### Objectives
1. **Consolidate State Management**
   - Audit all reactive state (modules, stores, components)
   - Migrate reactive objects in `modules/todo/state.ts` to Pinia
   - Define a single state management pattern for future modules

2. **Unify HTTP Client Layer**
   - Choose between axios (already used) or fetch API
   - Migrate fetchService to the chosen client
   - Create a single, reusable HTTP service abstraction with error handling and interceptors
   - Add request/response interceptors for logging, auth, error handling

3. **Establish UI Design System**
   - Document the boundary between Element Plus (component library) and Tailwind (utilities)
   - Define when to use each (e.g., forms → Element Plus, spacing/utilities → Tailwind)
   - Create shared component conventions (naming, folder structure, prop patterns)

4. **Strengthen Testing Infrastructure**
   - Establish test conventions (unit vs. integration split)
   - Add tests for core state management and services
   - Configure vitest for consistent test execution

#### Why This Phase First
- Unblock subsequent phases: Contributors won't be debating patterns while implementing features
- Prevent rework: Technical debt compounds quickly in web projects; fix it before it affects 10 features
- Enable parallel work: Once patterns are fixed, multiple contributors can work on different modules independently

#### Success Criteria
- All state management uses Pinia (or documented exceptions with justification)
- All HTTP calls go through a single service layer
- A "component template" guide exists and is used for new components
- Core tests achieve 60%+ coverage on services and stores

#### Resources & Constraints
- **Estimated effort**: 1–2 developer-weeks (can be split across 2 contributors)
- **Dependencies**: None; this is foundational
- **Risk**: Refactoring could introduce subtle bugs; mitigate with thorough testing

---

### **Phase 2: Feature Completion & Integration (Weeks 4–7)**
**Purpose**: Realize the roadmap features (v0.2.0) using the stable patterns from Phase 1.

**Goal**: Implement roadmap/milestone CRUD operations, GitHub integration, and export functionality with minimal refactoring during development.

#### Objectives
1. **Build Roadmap Module**
   - Create `modules/roadmap/` with its own state store, components, and services
   - Implement CRUD operations (create, read, update, delete)
   - Use patterns established in Phase 1
   - Ensure API contracts align with backend expectations

2. **Build Milestone Module**
   - Create `modules/milestone/` with state management
   - Implement milestone-roadmap relationships (dependencies)
   - Add milestone status tracking (planned, in-progress, completed)
   - Connect to roadmap module

3. **Integrate GitHub Activity Signals** (optional complexity tier)
   - Add GitHub API service (separate from core services, to isolate third-party complexity)
   - Fetch activity signals (commits, PRs, issues) for context
   - Display activity indicators on milestones (consider deferring visual design if API works)

4. **Implement Export Functionality**
   - Support JSON export (simpler, unblocks users immediately)
   - Support CSV or Markdown export (nice-to-have, can be deferred)
   - Reuse component patterns for export dialogs

#### Why This Phase Works in Parallel (Conditionally)
- **Parallel tracks**: If Phase 1 is complete, two contributors can work on Roadmap and Milestone modules independently
- **Sequential dependencies**: GitHub integration should begin only after basic modules are stable (avoids third-party API complexity early)
- **Independent scope**: Export is standalone and can be assigned freely

#### Success Criteria
- Roadmap CRUD operations work end-to-end (UI ↔ API)
- Milestone tracking shows clear state transitions
- GitHub integration either works or is explicitly deferred with a recorded decision
- Export produces valid output for all formats attempted
- Test coverage for new modules ≥ 60%

#### Uncertainties to Resolve
1. **Backend API contract**: Are the existing API endpoints (`/api/roadmaps`, `/api/roadmaps/{id}/milestones`) already designed? If not, finalize the schema now.
2. **GitHub API rate limits**: How many users will check activity? Does the feature need caching or background updates?
3. **Milestone dependencies**: How complex are dependencies? (simple linear order vs. DAG?) This affects Phase 2 complexity significantly.

#### Resources & Constraints
- **Estimated effort**: 2–3 developer-weeks
- **Can run in parallel with Phase 1?** Partially; wait for Phase 1 to establish patterns, then overlap in final 1–2 weeks

---

### **Phase 3: Scale, Polish & Sustainability (Weeks 8+)**
**Purpose**: Prepare for user-facing scale and long-term maintainability.

**Goal**: Optimize for performance, accessibility, mobile usability, and contribution sustainability.

#### Objectives
1. **Performance & Caching**
   - Implement client-side caching for roadmaps and milestones (localStorage or IndexedDB)
   - Add pagination or virtualization for large lists
   - Profile and optimize re-renders in complex components

2. **Accessibility & Internationalization**
   - Audit WCAG compliance (keyboard navigation, screen reader compatibility)
   - Set up i18n framework (consider the cost-benefit; defer if users are monolingual for now)
   - Test with assistive technologies

3. **Mobile-First Responsive Design**
   - Review and enhance Tailwind responsive classes
   - Ensure Element Plus components adapt well on mobile
   - Test on real devices or realistic emulation

4. **Contribution Sustainability**
   - Write architectural decision records (ADRs) for Phase 1 & 2 choices
   - Create contributor onboarding guide (project structure, patterns, git workflow)
   - Establish linting and pre-commit hooks to enforce standards
   - Add GitHub Actions CI/CD for automated testing and building

5. **User-Facing Polish**
   - Implement custom themes (mentioned in v0.3.0 but deferred unless high-value)
   - Add error boundaries and user-friendly error messages
   - Implement loading states and skeleton screens consistently

#### Why This Phase Is "Longer-Term"
- **Not blocking**: Users can use the app after Phase 2; Phase 3 improves experience and sustainability
- **Effort is discretionary**: Pick the 2–3 items with highest ROI (e.g., mobile + caching + ADRs) and defer the rest
- **Parallel-friendly**: These efforts don't conflict; smaller teams can own individual items

#### Success Criteria (Subset; Prioritize)
- Mobile layouts are functional and readable
- Client-side caching reduces API calls by >50% for repeated navigation
- Contributor onboarding guide brings a new developer to "first PR ready" in <2 hours
- CI/CD pipeline runs and blocks merges on test failures

#### Deferred / Out of Scope (for Phase 3)
- **Real-time collaboration** (complex, requires backend architecture changes; revisit if user demand warrants)
- **Advanced filtering/search** (covered in Phase 2; enhancements can come later)
- **Custom themes** (nice-to-have; users can style via Tailwind configs or CSS overrides)

#### Resources & Constraints
- **Estimated effort**: 2–4 developer-weeks (depending on what's prioritized)
- **Can overlap with Phase 2**: Yes; polish and sustainability don't block feature development

---

## Execution Roadmap: Sequencing & Parallelization

```
Timeline Overview (Assuming 1–2 contributors):

Week 1–3:   Phase 1 (Foundation Alignment)
              ├─ Consolidate State Management
              ├─ Unify HTTP Client Layer
              ├─ Establish UI Design System
              └─ Strengthen Testing

Week 4–7:   Phase 2 (Feature Completion)
              ├─ Roadmap Module (Contributor A)
              ├─ Milestone Module (Contributor B) [starts Week 4.5 if Phase 1 done]
              ├─ GitHub Integration [starts Week 6, lower priority]
              └─ Export Functionality [parallel, any time after Week 4]

Week 8+:    Phase 3 (Scale & Sustainability)
              ├─ Performance & Caching
              ├─ Accessibility & Mobile
              └─ Contribution Sustainability (ADRs, CI/CD, onboarding)
```

### Parallel Work Recommendations
- **Phase 1 & 2 overlap**: In the final 1–2 weeks of Phase 1, start foundational design for Phase 2 modules. Begin Phase 2 once state/service patterns are locked.
- **Phase 2 & 3 overlap**: Polish and sustainability efforts (ADRs, CI/CD, onboarding) can start once Phase 2 APIs are stable.
- **Avoid too much concurrency**: With 1–2 contributors, prioritize depth over breadth. Complete Phase 1 fully before spreading across Phase 2 tracks.

---

## Critical Uncertainties & Decisions to Resolve

### Must Decide Before Phase 1 Ends
1. **Backend Readiness**: Is a backend API available? If not, Phase 2 will need mock data or a lightweight mock server.
2. **State Management Choice**: Commit to Pinia for all state, or are there exceptions? Document them.
3. **HTTP Client Choice**: Consolidate to axios or fetch—don't delay this decision.
4. **UI Library Boundary**: When to use Element Plus vs. Tailwind (e.g., complex forms → EP, spacing → Tailwind).

### Should Be Addressed During Phase 2
1. **GitHub Integration Complexity**: Scope the MVP (just activity signals?) vs. full integration (PRs, issues, etc.).
2. **Milestone Dependency Model**: Linear sequence or DAG support? This shapes data model and UI.
3. **Export Format Priorities**: Which formats matter most? (JSON, CSV, Markdown, PDF?)

### Out of Scope / Deferred
1. **Real-time collaboration** (complex socket/websocket infrastructure)
2. **Mobile app** (React Native, Flutter, or dedicated mobile web)
3. **Self-hosting / On-premise options** (consider if demand justifies)

---

## How This Roadmap Aligns Contributors

### For Maintainers
- **Clear priorities**: Phase 1 unblocks everything; Phases 2 & 3 follow naturally
- **Reduced surprises**: Architectural decisions are explicit; PRs won't be rejected for "pattern violations" if patterns are unclear
- **Scalability**: Once patterns are set, onboarding new contributors is faster

### For Contributors
- **Reduced ambiguity**: "Should I use Pinia or reactive?" has one answer
- **Parallel opportunities**: After Phase 1, multiple contributors can own different modules
- **Realistic scope**: Milestones are sized for humans; not overwhelming
- **Feedback loops**: Each phase has success criteria; progress is measurable

### For Users
- **Predictability**: Roadmap is public; users know what's coming and when to check back
- **Quality**: Phases ensure refactoring debt doesn't accumulate; new features are stable
- **Sustainability**: Contribution infrastructure ensures the project remains healthy

---

## Resource Planning & Constraints

### Effort Estimates (Developer-Weeks)
| Phase | Effort | Estimated Timeline | Parallelizable? |
|-------|--------|-------------------|-----------------|
| Phase 1 | 1.5–2 | Weeks 1–3 | Partial (2 small teams) |
| Phase 2 | 2–3 | Weeks 4–7 | Significant (Roadmap + Milestone) |
| Phase 3 | 2–4 | Weeks 8+ | High (independent workstreams) |
| **Total** | **5.5–9** | **8+ weeks** | — |

### Assumptions
- 1–2 active contributors available consistently
- Backend API is either ready or will be mocked (doesn't block frontend)
- Codebase remains < 30 components (if it grows larger, revisit component library strategy)

### What Could Delay Progress
1. **Backend API not ready** → Mock the API early; don't block on backend
2. **Unclear requirements for GitHub integration** → Define MVP first (just activity signals?); defer complexity
3. **Scope creep in Phase 2** → Milestone dependencies become DAG instead of linear → phase doubles in length
4. **Low test coverage in Phase 1** → Refactoring in Phase 2 becomes risky; factor in more QA time

---

## Success Metrics & Review Points

### After Phase 1 (Week 3)
- [ ] All state management uses Pinia consistently
- [ ] All HTTP calls route through a single service layer
- [ ] Component conventions doc exists and is referenced in PRs
- [ ] Core tests pass and cover services/stores (60%+ coverage)

### After Phase 2 (Week 7)
- [ ] Roadmap CRUD works end-to-end
- [ ] Milestone tracking is functional
- [ ] GitHub integration works or is explicitly deferred with recorded rationale
- [ ] Export produces output in at least one format
- [ ] Module tests achieve 60%+ coverage

### After Phase 3 (Week 8+)
- [ ] ADRs document Phase 1 & 2 decisions
- [ ] New contributor can onboard and make first PR in < 2 hours
- [ ] CI/CD pipeline runs on every PR
- [ ] Mobile layouts are functional
- [ ] Client-side caching measurably reduces API calls

---

## Questions for Stakeholders / Maintainers

Before starting, clarify:

1. **Backend API Status**: Is the API fully designed? Partially? Should we mock it?
2. **GitHub Integration**: Is this a must-have for v0.2.0, or a nice-to-have?
3. **User Base**: Are users monolingual? (Affects i18n priority)
4. **Team Size**: How many contributors can we sustain? (Affects onboarding urgency)
5. **Timeline**: Are there external deadlines? (Affects phase compression or deferral)

---

## Closing

This roadmap is **a guide, not a contract**. It provides structure for the next 8+ weeks while remaining flexible to real-world changes:
- If Phase 1 uncovers architectural issues, the timeline shifts, but the goal (stable patterns) remains.
- If users demand a feature urgently, it can be prioritized in Phase 2 or bumped up with tradeoffs understood.
- If team size shrinks, phases extend but remain coherent.

The core insight: **Aligning on patterns before scaling features prevents costly rework and makes collaboration sustainable.**

---

## Appendix: Mapping to Existing ROADMAP.md

| ROADMAP.md Item | Phase | Status |
|---|---|---|
| Basic project setup, Dashboard, Todo list, Settings | — | ✅ Complete (v0.1.0) |
| Mixed state management + mixed UI libraries | Phase 1 | 🔧 To be unified |
| Roadmap creation & management | Phase 2 | 📋 Planned |
| Milestone tracking w/ dependencies | Phase 2 | 📋 Planned |
| GitHub integration | Phase 2 | 📋 Planned (conditional) |
| Export functionality | Phase 2 | 📋 Planned |
| Real-time collaboration | Phase 3+ | 🚫 Deferred (scope too large for now) |
| Advanced filtering & search | Phase 3 | 📋 Nice-to-have |
| Custom themes | Phase 3 | 📋 Lower priority |
| Mobile responsive improvements | Phase 3 | 📋 Planned |
