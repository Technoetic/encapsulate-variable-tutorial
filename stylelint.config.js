export default {
  extends: ["stylelint-config-standard"],
  rules: {
    "color-named": "never",
    "color-no-hex": true,
    "declaration-property-value-disallowed-list": {
      "/^font-family$/": ["/Inter/", "/Roboto/", "/Arial/"],
    },
    "selector-class-pattern": null,
    "custom-property-pattern": null,
  },
  ignoreFiles: ["dist/**", "coverage/**", "node_modules/**"],
};
