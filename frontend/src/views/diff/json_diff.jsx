import { makeStyles } from "@griffel/react";

const useClasses = makeStyles({
  layout: { display: "grid", gridTemplateRows: "1fr 50px 1fr" },
});

export default function JSONDiff() {
  const classes = useClasses();
  return <div className={classes.layout}></div>;
}
