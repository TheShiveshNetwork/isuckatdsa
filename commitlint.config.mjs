export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Plain messages like "linked list notes" are allowed locally.
    // They simply will not trigger a semantic-release version bump.
    "type-empty": [0, "never"],
    "subject-empty": [0, "never"],
  },
};
