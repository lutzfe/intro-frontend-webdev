import type {SuiteConfiguration} from "sap/ui/test/starter/config";
export default {
	name: "QUnit test suite for the UI5 Application: intro.webdev.frontend",
	defaults: {
		page: "ui5://test-resources/intro/webdev/frontend/Test.qunit.html?testsuite={suite}&test={name}",
		qunit: {
			version: 2
		},
		sinon: {
			version: 4
		},
		ui5: {
			language: "EN",
			theme: "sap_horizon"
		},
		coverage: {
			only: ["intro/webdev/frontend/"],
			never: ["test-resources/intro/webdev/frontend/"]
		},
		loader: {
			paths: {
				"intro/webdev/frontend": "../"
			}
		}
	},
	tests: {
		"unit/unitTests": {
			title: "Unit tests for intro.webdev.frontend"
		},
		"integration/opaTests": {
			title: "Integration tests for intro.webdev.frontend"
		}
	}
} satisfies SuiteConfiguration;