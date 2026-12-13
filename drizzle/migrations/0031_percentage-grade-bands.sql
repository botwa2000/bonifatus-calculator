-- Percentage scales: value bands for typed percentages (lib/calculator/tier.ts,
-- GradingSystem.deriveTier in the app). Each grade definition gets min_percent, the
-- lowest percentage of its band; a typed number takes the tier of the grade whose band
-- holds it. Before this, "85" on these scales had no tier and scored as 'below'.
--   CA_PERCENT: Ontario provincial scale (Growing Success). A grade's band is its
--     letter's range; levels 4/3/2/1 = tiers best/second/third/below (D = 50–59).
--   IN_PERCENT: CBSE nine-point scale (A1 91–100 … E2 0–20).
-- The existing quality_tier of every grade is unchanged. Idempotent.

UPDATE grading_systems gs
SET grade_definitions = (
  SELECT jsonb_agg(CASE WHEN b.min_percent IS NULL THEN d.def
    ELSE d.def || jsonb_build_object('min_percent', b.min_percent) END ORDER BY d.ord)
  FROM jsonb_array_elements(gs.grade_definitions) WITH ORDINALITY AS d(def, ord)
  LEFT JOIN (VALUES
    ('A+', 90), ('A', 85), ('A-', 80),
    ('B+', 77), ('B', 73), ('B-', 70),
    ('C+', 67), ('C', 63), ('C-', 60),
    ('D', 50), ('F', 0)
  ) AS b(grade, min_percent) ON b.grade = d.def->>'grade'
)
WHERE gs.code = 'CA_PERCENT' AND jsonb_array_length(gs.grade_definitions) = 11;

UPDATE grading_systems gs
SET grade_definitions = (
  SELECT jsonb_agg(CASE WHEN b.min_percent IS NULL THEN d.def
    ELSE d.def || jsonb_build_object('min_percent', b.min_percent) END ORDER BY d.ord)
  FROM jsonb_array_elements(gs.grade_definitions) WITH ORDINALITY AS d(def, ord)
  LEFT JOIN (VALUES
    ('A1', 91), ('A2', 81),
    ('B1', 71), ('B2', 61),
    ('C1', 51), ('C2', 41),
    ('D', 33),
    ('E1', 21), ('E2', 0)
  ) AS b(grade, min_percent) ON b.grade = d.def->>'grade'
)
WHERE gs.code = 'IN_PERCENT' AND jsonb_array_length(gs.grade_definitions) = 9;
