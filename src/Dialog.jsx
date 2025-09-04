import React, { useRef, useEffect, forwardRef } from "react";



const Show = forwardRef(function DialogModal({ open, children, onClose, ...props }, ref) {
  const dialog = useRef();

  // Expose internal dialog ref to parent
  useEffect(() => {
    if (ref) {
      if (typeof ref === "function") {
        ref(dialog.current);
      } else {
        ref.current = dialog.current;
      }
    }
  }, [ref]);

  // Handle open/close
  useEffect(() => {
    if (!dialog.current) return;

    if (open) {
      if (!dialog.current.open) {
        dialog.current.showModal(); // open the modal
      }
    } else {
      if (dialog.current.open) {
        dialog.current.close(); // close the modal
      }
    }
  }, [open]);

  return (
    <dialog ref={dialog} onClose={onClose} {...props}>
      {children}
    </dialog>
  );
});

export default Show;