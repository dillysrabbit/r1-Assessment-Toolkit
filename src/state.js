// Shared mutable state — all modules reference this single object.
// Properties are mutated directly (e.g. S.state = { type: 'braden', ... }).
const S = {
  state: {},
  currentChapter: null,
  focusIndex: 0,
  wheelLock: 0,
};

export default S;
