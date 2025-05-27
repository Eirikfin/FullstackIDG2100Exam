export function FormAgeGroup({ setAgeGroup, ageGroup }) {
  return (
    <fieldset>
      <legend>Age Group</legend>

      {[
        "less than 18",
        "18 to 24",
        "25 to 35",
        "36 to 55",
        "56 or older"
      ].map((group) => (
        <label key={group} style={{ display: "block", margin: "4px 0" }}>
          <input
            type="radio"
            name="ageGroup"
            value={group}
            checked={ageGroup === group}
            onChange={(e) => setAgeGroup(e.target.value)}
          />
          {" "}{group}
        </label>
      ))}
    </fieldset>
  );
}
