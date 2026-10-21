# Guide: Clean Extraction & Archiving SpecOS Post-Scaffolding
*(Moving SpecOS Outside the Project Repository After Scaffolding)*

**Directory:** `SpecOS/docs/clean-extraction-guide.md`  
**Objective:** Safely archive or move `SpecOS/` out of the project repository after `<project>_specos` has been generated and validated.

---

## 1. When to Archive

Once the user executes `CUTOVER.md` and begins feature construction, `SpecOS/` has fulfilled its initialization role.
* **In `in-repo` mode:** Moving `SpecOS/` out leaves application source code plus `<project>_specos` artifacts (`AGENTS.md`, `specos.config.json`, `maps/`, `rules/`, `tools/`).
* **In `twin-container` mode (`<proj>_p/` + `<proj>_p/<repo>/`):** `<project>_specos` lives in `<proj>_p/` **outside Git**, while `<proj>_p/<repo>/` remains a 100% pure source repository (`git config core.hooksPath ../hooks`). Run `node tools/verify-specos.mjs verify-hygiene` to verify zero AI files leaked into `<repo>/`.

---

## 2. Extraction Steps

```bash
# Option A: Move SpecOS to an external tools or archive directory:
mv SpecOS/ ~/tools/SpecOS/

# Option B: Move up to the outer workspace container:
mv SpecOS/ ../SpecOS_archive/

# Verify git working tree:
git status
```

---

## 3. Zero Runtime Dependency Guarantee

* `<project>_specos` carries **zero runtime or compile-time dependencies** on `SpecOS/`.
* All generated rules, modular maps, contracts, and verification scripts (`tools/verify-specos.mjs`) are fully self-contained inside the target repository.
