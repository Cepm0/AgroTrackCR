import React from 'react';
import {createPortal} from 'react-dom';
import {motion} from 'motion/react';
const ease=[.22,1,.36,1];
export const spring={type:'spring',stiffness:420,damping:36,mass:.8};
export const pageEnter={initial:{opacity:0,y:10},animate:{opacity:1,y:0},transition:{duration:.32,ease}};
// Entrada escalonada de listas; el retraso tiene un tope para que las listas largas no se sientan lentas.
export const rise=(i=0)=>({initial:{opacity:0,y:8},animate:{opacity:1,y:0},transition:{duration:.3,ease,delay:Math.min(i*.04,.24)}});
export const fade=(i=0)=>({initial:{opacity:0},animate:{opacity:1},transition:{duration:.28,ease,delay:Math.min(i*.04,.24)}});
// Se monta en body: un ancestro con transform animado rompería el position:fixed del overlay.
export function ModalLayer({children,onDismiss,labelledBy,dialogRef}){
 const leave={duration:.14,ease:'easeOut'};
 return createPortal(<motion.div className="modal-overlay" initial={{opacity:0}} animate={{opacity:1,transition:{duration:.18}}} exit={{opacity:0,pointerEvents:'none',transition:leave}} onClick={e=>e.target===e.currentTarget&&onDismiss()}>
  <motion.section ref={dialogRef} className="modal" role="dialog" aria-modal="true" aria-labelledby={labelledBy} initial={{opacity:0,y:14,scale:.98}} animate={{opacity:1,y:0,scale:1,transition:spring}} exit={{opacity:0,y:6,scale:.985,transition:leave}}>{children}</motion.section>
 </motion.div>,document.body);
}
