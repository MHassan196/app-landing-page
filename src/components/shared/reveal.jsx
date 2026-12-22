import { forwardRef, useCallback, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ease } from "../../theme/tokens";
import { cx } from "./cx";

const STAGGER = 0.1;

// Fades and lifts its content in the first time it scrolls into view. It also
// adds the "in" class, which CSS uses for in-view effects on children
// (path drawing, row stagger). `index` staggers siblings.
const Reveal = forwardRef(function Reveal({ as = "div", index = 0, className, children, ...rest }, forwardedRef) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const Tag = motion[as];

  const setRefs = useCallback(
    (node) => {
      ref.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef]
  );

  return (
    <Tag
      ref={setRefs}
      className={cx(className, inView && "in")}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.9, ease, delay: index * STAGGER }}
      {...rest}
    >
      {children}
    </Tag>
  );
});

export default Reveal;
