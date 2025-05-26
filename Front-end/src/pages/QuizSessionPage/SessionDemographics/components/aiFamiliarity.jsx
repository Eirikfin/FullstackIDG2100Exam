export function FormAiFamiliarity({aiFamiliarity, setAiFamiliarity}) {
  return (
    <fieldset>
      <legend>Familiarity with Ai</legend>

      {Array.from({ length: 7 }, (_, i) => i + 1).map((i) => (
        <label key={i}>
          <input
            type="radio"
            name="aiFamiliarity"
            value={i}
            checked={aiFamiliarity === String(i)}
            onChange={(e) => setAiFamiliarity(e.target.value)}
          />
          {i}
        </label>
      ))}
    </fieldset>
  );
}
