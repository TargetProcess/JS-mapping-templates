# JS mapping templates

Public templates for the JavaScript parts of Targetprocess integrations: field mappings, routings, comparators and automation rules. Copy a template, replace the placeholders and adjust it to your profile.

Supported tools: Jira, Azure DevOps (ADO), GitHub, and Targetprocess to Targetprocess (TPI).

## Structure

| Folder | Content |
| --- | --- |
| [mappings](./mappings) | JS field mappings and the comparators that belong to them, by tool: `jira`, `ado`, `github`, `tpi`, and `common` for tool independent ones |
| [routings](./routings) | JS routings (mapping scopes), by tool: `jira`, `ado`, `github` |
| [automation-rules](./automation-rules) | Automation rules with scripts, by tool: `jira`, `ado` |
| [utilities](./utilities) | Helper scripts: `ado` token update, `ssl` test certificates |

## Conventions

- Names are lowercase with hyphens.
- Direction is written as `TP > Jira`, `Jira > TP`, `TP > ADO`, `ADO > TP`. "TP" and "ATP" mean Targetprocess.
- A comparator is stored next to the mapping it belongs to.
- In the folders of [mappings with comparators](./mappings/jira/mappings-with-comparators), `jira-to-tp.js` is the script for the direction where Jira is the source, `tp-to-jira.js` is the script for the direction where Targetprocess is the source, and `comparator.js` is the comparator of the pair.
- Templates contain no real account names, e-mails, tokens or IDs. Values such as `example.com`, `domain.com`, `your-account.tpondemand.com`, `00000000-0000-0000-0000-000000000000` and `customfield_XXXXX` are placeholders. Do not add real data when you contribute.

## Contents

### Mappings

#### Common

- [Add relation to tp](./mappings/common/add-relation-to-tp.md) - Add a relation (a Bug in the Bugs collection) to the Targetprocess entity from a field mapping.
- [Targetprocess checkbox mapping](./mappings/common/targetprocess-checkbox-mapping.md) - Set a checkbox to true or false based on the process and the entity type.
- [With retries](./mappings/common/with-retries.md) - Retry error-prone logic inside a mapping.

#### Jira

- [Assigned teams to multi select](./mappings/jira/assigned-teams-to-multi-select.md) - Assigned Teams to a Jira multi select field.
- [Collection to string](./mappings/jira/collection-to-string.md) - Entity collection to a comma separated Jira text field.
- [Entity state status](./mappings/jira/entity-state-status.md) - Entity state to Jira status and back.
- [Id to text jira field](./mappings/jira/id-to-text-jira-field.md) - Targetprocess URL in a Jira text field.
- [Id to weblinks](./mappings/jira/id-to-weblinks.md) - Link to the Targetprocess item in the Jira web links.
- [Jira cf to agile release train](./mappings/jira/jira-cf-to-agile-release-train.md) - Agile Release Train to a Jira custom field (TP > Jira).
- [Jira cf to agile release trains](./mappings/jira/jira-cf-to-agile-release-trains.md) - Agile Release Trains to a Jira custom field (TP > Jira).
- [Jira components fix version to feature](./mappings/jira/jira-components-fix-version-to-feature.md) - Jira versions and components to a Targetprocess Feature.
- [Jira components fix version to string](./mappings/jira/jira-components-fix-version-to-string.md) - Jira versions and components to a string.
- [Jira components to tp assigned teams](./mappings/jira/jira-components-to-tp-assigned-teams.md) - Jira components and Targetprocess Assigned Teams.
- [Jira fix versions to build by fixversion id](./mappings/jira/jira-fix-versions-to-build-by-fixversion-id.md) - Jira fix versions and Targetprocess builds, matched by fix version ID.
- [Jira fix versions to build by name](./mappings/jira/jira-fix-versions-to-build-by-name.md) - Jira fix versions and Targetprocess builds, matched by name.
- [Jira fix versions to planned dates](./mappings/jira/jira-fix-versions-to-planned-dates.md) - Jira fix versions to planned dates (Jira > TP).
- [Jira fix versions to release](./mappings/jira/jira-fix-versions-to-release.md) - Jira fix versions and Targetprocess releases.
- [Jira labels components to tags](./mappings/jira/jira-labels-components-to-tags.md) - Jira labels and components to Targetprocess tags (Jira > TP).
- [Jira multiple select to multiple select](./mappings/jira/jira-multiple-select-to-multiple-select.md) - Multiple select to multiple select (TP > Jira).
- [Jira multiple select tp collection option id](./mappings/jira/jira-multiple-select-tp-collection-option-id.md) - Jira multiple select and a Targetprocess collection, matched by option ID.
- [Jira project cf team to tp teams](./mappings/jira/jira-project-cf-team-to-tp-teams.md) - Jira project custom field and Targetprocess Teams (TP > Jira).
- [Jira project key to tp team](./mappings/jira/jira-project-key-to-tp-team.md) - Jira project key to Targetprocess Team.
- [Jira project key tp team](./mappings/jira/jira-project-key-tp-team.md) - Jira project key custom field on the Team entity.
- [Jira project to epic arts](./mappings/jira/jira-project-to-epic-arts.md) - Jira project to the ARTs of an Epic (Jira > TP).
- [Jira project to feature art](./mappings/jira/jira-project-to-feature-art.md) - Jira project to the ART of a Feature (Jira > TP).
- [Jira project to tp team](./mappings/jira/jira-project-to-tp-team.md) - Jira project to Targetprocess Team (Jira > TP).
- [Jira single select to tp teams](./mappings/jira/jira-single-select-to-tp-teams.md) - Jira single select field to Assigned Teams (Jira > TP).
- [Jira status targetprocess team states](./mappings/jira/jira-status-targetprocess-team-states.md) - Team state and Jira status.
- [Jira team to team assignment by id](./mappings/jira/jira-team-to-team-assignment-by-id.md) - The Jira Team field and Team assignments, matched by team ID.
- [Jira worklog to tp time](./mappings/jira/jira-worklog-to-tp-time.md) - Jira worklog to Targetprocess time entity.
- [Priority mapping](./mappings/jira/priority-mapping.md) - Jira priority levels.
- [Release and team iteration to fix version](./mappings/jira/release-and-team-iteration-to-fix-version.md) - Release and Team Iteration to Jira fix versions.
- [Sprint field mapping](./mappings/jira/sprint-field-mapping.md) - Jira sprint to Team Iteration.
- [String to string transformations](./mappings/jira/string-to-string-transformations.md) - Different values on both sides: the Jira issue key as a prefix of the Targetprocess name.
- [Tags labels](./mappings/jira/tags-labels.md) - Tags and Jira labels.
- [Targetprocess assignments to multiple user](./mappings/jira/targetprocess-assignments-to-multiple-user.md) - Assignments to a Jira multiple user field (TP > Jira).
- [Targetprocess assignments to string](./mappings/jira/targetprocess-assignments-to-string.md) - Assignments (QA, Dev) to a string.
- [Targetprocess checkbox to jira checkbox](./mappings/jira/targetprocess-checkbox-to-jira-checkbox.md) - Targetprocess checkbox to Jira checkbox.
- [Targetprocess multiselect to jira components](./mappings/jira/targetprocess-multiselect-to-jira-components.md) - Targetprocess multi select and single select custom fields to Jira components.
- [Targetprocess multiselect to jira fix versions](./mappings/jira/targetprocess-multiselect-to-jira-fix-versions.md) - Targetprocess multi select and single select custom fields to Jira fix versions.
- [Targetprocess text cf to jira key](./mappings/jira/targetprocess-text-cf-to-jira-key.md) - Jira key and a Targetprocess text custom field.
- [Team states to string](./mappings/jira/team-states-to-string.md) - Team states to a string.
- [Tp team to jira components](./mappings/jira/tp-team-to-jira-components.md) - Targetprocess Team to Jira components, matched by name.

Advanced state mappings:

- [Entity state to jira state multiply workflows](./mappings/jira/advanced-state-mappings/entity-state-to-jira-state-multiply-workflows.md) - State mapping when several teams use different Jira workflows.
- [Jira status category to tp state](./mappings/jira/advanced-state-mappings/jira-status-category-to-tp-state.md) - Jira status category to Targetprocess state.

User mapping by account ID, with the comparators for the case when the e-mail is hidden:

- [Assignment assignee by account id](./mappings/jira/user-mapping-by-account-id/assignment-assignee-by-account-id.md) - Assignments and Jira Assignee, matched by account ID (Jira > TP).
- [Comparator user email hidden compare by email or login 1to1](./mappings/jira/user-mapping-by-account-id/comparator-user-email-hidden-compare-by-email-or-login-1to1.md) - Comparator for one user when the Jira e-mail can be hidden.
- [Comparator user email hidden compare by email or login nto1](./mappings/jira/user-mapping-by-account-id/comparator-user-email-hidden-compare-by-email-or-login-nto1.md) - Comparator for several assignments and one Jira user when the e-mail can be hidden.
- [Comparator user email hidden compare using api trick](./mappings/jira/user-mapping-by-account-id/comparator-user-email-hidden-compare-using-api-trick.md) - Comparator that finds the Jira user through the user search when the e-mail is hidden.
- [Owner reporter by account id](./mappings/jira/user-mapping-by-account-id/owner-reporter-by-account-id.md) - Owner and Jira Reporter, matched by account ID (Jira > TP).

Mappings with comparators (a mapping for each direction and the comparator, by field pair):

- [assigned-teams-to-project](./mappings/jira/mappings-with-comparators/assigned-teams-to-project) - [comparator.js](./mappings/jira/mappings-with-comparators/assigned-teams-to-project/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/assigned-teams-to-project/jira-to-tp.js)
- [business-lead-to-business-lead](./mappings/jira/mappings-with-comparators/business-lead-to-business-lead) - [comparator.js](./mappings/jira/mappings-with-comparators/business-lead-to-business-lead/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/business-lead-to-business-lead/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/business-lead-to-business-lead/tp-to-jira.js)
- [business-requirements-complete-to-business-requirements-complete](./mappings/jira/mappings-with-comparators/business-requirements-complete-to-business-requirements-complete) - [comparator.js](./mappings/jira/mappings-with-comparators/business-requirements-complete-to-business-requirements-complete/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/business-requirements-complete-to-business-requirements-complete/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/business-requirements-complete-to-business-requirements-complete/tp-to-jira.js)
- [components-to-components](./mappings/jira/mappings-with-comparators/components-to-components) - [comparator.js](./mappings/jira/mappings-with-comparators/components-to-components/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/components-to-components/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/components-to-components/tp-to-jira.js)
- [developer-to-assignee](./mappings/jira/mappings-with-comparators/developer-to-assignee) - [comparator.js](./mappings/jira/mappings-with-comparators/developer-to-assignee/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/developer-to-assignee/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/developer-to-assignee/tp-to-jira.js)
- [entity-state-to-status/epic-to-capability](./mappings/jira/mappings-with-comparators/entity-state-to-status/epic-to-capability) - [comparator.js](./mappings/jira/mappings-with-comparators/entity-state-to-status/epic-to-capability/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/entity-state-to-status/epic-to-capability/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/entity-state-to-status/epic-to-capability/tp-to-jira.js)
- [entity-state-to-status/feature-epic-and-user-story-story](./mappings/jira/mappings-with-comparators/entity-state-to-status/feature-epic-and-user-story-story) - [comparator.js](./mappings/jira/mappings-with-comparators/entity-state-to-status/feature-epic-and-user-story-story/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/entity-state-to-status/feature-epic-and-user-story-story/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/entity-state-to-status/feature-epic-and-user-story-story/tp-to-jira.js)
- [entity-state-to-status/portfolio-epic-to-initiative](./mappings/jira/mappings-with-comparators/entity-state-to-status/portfolio-epic-to-initiative) - [comparator.js](./mappings/jira/mappings-with-comparators/entity-state-to-status/portfolio-epic-to-initiative/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/entity-state-to-status/portfolio-epic-to-initiative/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/entity-state-to-status/portfolio-epic-to-initiative/tp-to-jira.js)
- [imported-by-native-integration-to-id](./mappings/jira/mappings-with-comparators/imported-by-native-integration-to-id) - [comparator.js](./mappings/jira/mappings-with-comparators/imported-by-native-integration-to-id/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/imported-by-native-integration-to-id/jira-to-tp.js)
- [jira-assignee-to-assignee](./mappings/jira/mappings-with-comparators/jira-assignee-to-assignee) - [comparator.js](./mappings/jira/mappings-with-comparators/jira-assignee-to-assignee/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/jira-assignee-to-assignee/jira-to-tp.js)
- [jira-fix-versions-to-fix-versions](./mappings/jira/mappings-with-comparators/jira-fix-versions-to-fix-versions) - [comparator.js](./mappings/jira/mappings-with-comparators/jira-fix-versions-to-fix-versions/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/jira-fix-versions-to-fix-versions/jira-to-tp.js)
- [jira-link-to-key](./mappings/jira/mappings-with-comparators/jira-link-to-key) - [comparator.js](./mappings/jira/mappings-with-comparators/jira-link-to-key/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/jira-link-to-key/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/jira-link-to-key/tp-to-jira.js)
- [jira-reporter-to-reporter](./mappings/jira/mappings-with-comparators/jira-reporter-to-reporter) - [comparator.js](./mappings/jira/mappings-with-comparators/jira-reporter-to-reporter/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/jira-reporter-to-reporter/jira-to-tp.js)
- [owner-to-reporter](./mappings/jira/mappings-with-comparators/owner-to-reporter) - [comparator.js](./mappings/jira/mappings-with-comparators/owner-to-reporter/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/owner-to-reporter/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/owner-to-reporter/tp-to-jira.js)
- [portfolio-it-lead-to-it-lead](./mappings/jira/mappings-with-comparators/portfolio-it-lead-to-it-lead) - [comparator.js](./mappings/jira/mappings-with-comparators/portfolio-it-lead-to-it-lead/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/portfolio-it-lead-to-it-lead/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/portfolio-it-lead-to-it-lead/tp-to-jira.js)
- [project-to-portfolio](./mappings/jira/mappings-with-comparators/project-to-portfolio) - [comparator.js](./mappings/jira/mappings-with-comparators/project-to-portfolio/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/project-to-portfolio/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/project-to-portfolio/tp-to-jira.js)
- [tags-to-labels](./mappings/jira/mappings-with-comparators/tags-to-labels) - [comparator.js](./mappings/jira/mappings-with-comparators/tags-to-labels/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/tags-to-labels/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/tags-to-labels/tp-to-jira.js)
- [tech-debt-to-tech-debt/epic-capability](./mappings/jira/mappings-with-comparators/tech-debt-to-tech-debt/epic-capability) - [jira-to-tp.js](./mappings/jira/mappings-with-comparators/tech-debt-to-tech-debt/epic-capability/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/tech-debt-to-tech-debt/epic-capability/tp-to-jira.js)
- [tech-debt-to-tech-debt/feature-epic-and-user-story-story](./mappings/jira/mappings-with-comparators/tech-debt-to-tech-debt/feature-epic-and-user-story-story) - [comparator.js](./mappings/jira/mappings-with-comparators/tech-debt-to-tech-debt/feature-epic-and-user-story-story/comparator.js), [jira-to-tp.js](./mappings/jira/mappings-with-comparators/tech-debt-to-tech-debt/feature-epic-and-user-story-story/jira-to-tp.js), [tp-to-jira.js](./mappings/jira/mappings-with-comparators/tech-debt-to-tech-debt/feature-epic-and-user-story-story/tp-to-jira.js)

#### ADO

- [Ado id to tp cf url](./mappings/ado/ado-id-to-tp-cf-url.md) - Two-way mapping between a Targetprocess URL custom field and the ADO work item ID.
- [Advanced state mappings](./mappings/ado/advanced-state-mappings.md) - State mapping that depends on the Targetprocess project.
- [Art to area path](./mappings/ado/art-to-area-path.md) - Agile Release Train to Area Path (TP > ADO).
- [Arts to area path](./mappings/ado/arts-to-area-path.md) - Area Path to Agile Release Train (ADO > TP).
- [Assigned team area path](./mappings/ado/assigned-team-area-path.md) - Assigned Teams to Area Path (TP > ADO).
- [Assigned to assignment swap domain](./mappings/ado/assigned-to-assignment-swap-domain.md) - ADO Assigned To to Targetprocess assignment, with the e-mail domain swapped (ADO > TP).
- [README](./mappings/ado/basic-use-cases/project-to-project-use-case/README.md) - Basic demo setup: two-way sync of Epic > Feature > User Story, project to project, with PIs, Team Iterations, ARTs and Teams. Contains mappings per entity type and two automation rules.
  - [epic-portfolio-epic](./mappings/ado/basic-use-cases/project-to-project-use-case/epic-portfolio-epic) - Mappings for Epic (Portfolio Epic) to Epic: Agile Release Trains and Assigned Teams to Area Path
  - [feature-feature](./mappings/ado/basic-use-cases/project-to-project-use-case/feature-feature) - Mappings for Feature to Feature: ART, Assigned Teams, Release and Team Iteration with Area Path and Iteration Path
  - [user-story-story](./mappings/ado/basic-use-cases/project-to-project-use-case/user-story-story) - Mappings for User Story to Story: Assigned Teams, Release and Team Iteration with Area Path and Iteration Path
  - [automation-rules-to-push-pi-tis-to-azdo](./mappings/ado/basic-use-cases/project-to-project-use-case/automation-rules-to-push-pi-tis-to-azdo) - Two automation rules that push Team Iterations to ADO
- [Entity state to state](./mappings/ado/entity-state-to-state.md) - Entity state to ADO state and back.
- [Exd to single select](./mappings/ado/exd-to-single-select.md) - ExD entity and single select field (ADO > TP).
- [External atp cf to type](./mappings/ado/external-atp-cf-to-type.md) - External custom field to ADO work item type (TP > ADO).
- [Release to iteration path](./mappings/ado/release-to-iteration-path.md) - Release to Iteration Path and back.
- [Tags to tags](./mappings/ado/tags-to-tags.md) - Tags in both directions, converting the separator.
- [Team iteration to iteration path](./mappings/ado/team-iteration-to-iteration-path.md) - Team Iteration to Iteration Path and back.

#### GitHub

- [Comparator](./mappings/github/id-to-tp-url/comparator.md) - Comparator for the mapping above.
- [Mapping](./mappings/github/id-to-tp-url/mapping.md) - GitHub issue ID to a Targetprocess URL custom field with the link `repo#number`.

#### TPI (Targetprocess to Targetprocess)

- [Assigned teams mapping](./mappings/tpi/assigned-teams-mapping.md) - Assigned Teams between two Targetprocess accounts, read through the proxy.
- [Assigned teams to assigned teams](./mappings/tpi/assigned-teams-to-assigned-teams.md) - Assigned Teams matched by name. Missing teams can be created.

### Routings

#### Jira

- [Dynamic routing process filtering](./routings/jira/dynamic-routing-process-filtering.md) - Routing with a filter by the Targetprocess process.
- [Dynamic routing targetprocess jira](./routings/jira/dynamic-routing-targetprocess-jira.md) - A Feature with the "Jira project key" field is pushed to that Jira project.
- [Dynamic routing](./routings/jira/dynamic-routing.md) - Jira to Targetprocess based on a custom field value in Jira.
- [Jira tp based on parent custom field value](./routings/jira/jira-tp-based-on-parent-custom-field-value.md) - Epic and Initiative by the "ATP Portfolio" custom field, Story and Bug by the parent Epic.
- [Jira tp to one tp project](./routings/jira/jira-tp-to-one-tp-project.md) - All Jira data to one Targetprocess project.
- [Route child based on parent](./routings/jira/route-child-based-on-parent.md) - Route a child issue based on its parent.
- [Route child issue based on epic share project](./routings/jira/route-child-issue-based-on-epic-share-project.md) - Route an issue to the project of its shared Epic.
- [Tp jira based on custom field on team](./routings/jira/tp-jira-based-on-custom-field-on-team.md) - Targetprocess to Jira by the "Jira Project" custom field on the Team.

#### ADO

- [Dynamic routing based on parent](./routings/ado/dynamic-routing-based-on-parent.md) - Route a child item to the scope of its parent.

#### GitHub

- [Github to tp by parent issue](./routings/github/github-to-tp-by-parent-issue.md) - GitHub to Targetprocess: a sub-issue goes to the project of its shared parent, others to a default project. Batched requests.
- [Project to tp team](./routings/github/project-to-tp-team.md) - GitHub Iteration to the Targetprocess Team named like the GitHub Project.
- [Tp to github by repo relation](./routings/github/tp-to-github-by-repo-relation.md) - Targetprocess to GitHub by the "Repo" relation (ExD entity). Repositories come from `args.targetScopes`; one query per entity type.
- [Tp to github by repository field](./routings/github/tp-to-github-by-repository-field.md) - Targetprocess to GitHub by the "Repository" custom field. Repositories come from `args.targetScopes`; one query for all entities.

### Automation rules

#### Jira

- [Auto complete](./automation-rules/jira/auto-start-complete-sprint/auto-complete.md) - Complete a Jira sprint automatically (JSON).
- [Auto start](./automation-rules/jira/auto-start-complete-sprint/auto-start.md) - Start a Jira sprint automatically (JSON).
- [Main handler](./automation-rules/jira/auto-start-complete-sprint/main-handler.md) - Main handler of the sprint automation.
- [Convert delete webhook based](./automation-rules/jira/convert-delete-webhook-based.md) - Convert, delete and move issues in Jira when the two-way delete and convert is disabled.
- [Custom convert atp to jira](./automation-rules/jira/custom-convert-atp-to-jira.md) - Convert Targetprocess entities in Jira when several entities are created or deleted.
- [Link past tis main rule](./automation-rules/jira/link-past-tis/link-past-tis-main-rule.js) - Link already existing Team Iterations: main rule.
- [Link past tis trigger](./automation-rules/jira/link-past-tis/link-past-tis-trigger.js) - Link already existing Team Iterations: trigger.
- [Pull projects from jira time based](./automation-rules/jira/pull-projects-from-jira-time-based.md) - Time-based rule that pulls Jira projects and creates ExD entities.
- [Push tis to jira](./automation-rules/jira/push-tis-to-jira.md) - Push Team Iterations to Jira when they are created.
- [Unlink push entity](./automation-rules/jira/unlink-push-entity.md) - Unlink and push entities, for example when a Team Assignment is created.

#### ADO

- [Convert delete webhook based](./automation-rules/ado/convert-delete-webhook-based.md) - Convert, delete and move work items in ADO when the two-way delete and convert is disabled.

### Utilities

- [Update profile token](./utilities/ado/update-profile-token.md) - Node script that sets a new target tool token in a profile.
- [Client](./utilities/ssl/client-server/client.js) - HTTPS client with a client certificate.
- [Server](./utilities/ssl/client-server/server.js) - HTTPS server that checks the client certificate.
- [Create certs localhost with ca](./utilities/ssl/create-certs-localhost-with-ca.sh) - Create a CA and certificates for localhost.
