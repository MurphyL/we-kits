import React from "react";

import {
  Combobox,
  makeStyles,
  Option,
  useId,
} from "@fluentui/react-components";

import { Button } from "@fluentui/react-components";

export default function ApplyExecution() {
  const options = ["Cat", "Dog", "Ferret", "Fish", "Hamster", "Snake"];
  const [formState, setFormState] = React.useState({ agentId: null });
  const handleSubmit = (ev) => {
    ev.preventDefault();
    console.log(formState);
  };
  return (
    <section>
      <form onSubmit={handleSubmit}>
        <div>
          <Combobox
            placeholder="Select an animal"
            value={formState.agentId}
            onChange={(evt, data) =>
              setFormState({ ...formState, agentId: data.value })
            }
          >
            {options.map((option) => (
              <Option key={option} disabled={option === "Ferret"}>
                {option}
              </Option>
            ))}
          </Combobox>
          <Button>Example</Button>
        </div>
      </form>
    </section>
  );
}
