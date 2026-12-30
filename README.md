# Redmine Subtask List Accordion

This plugin provide accordion tree to subtask-list on issue.

* http://www.redmine.org/plugins/redmine_subtask_list_accordion

## Features

* Add accordion feature to subtask-list.
* Add 'Expand this tree', 'Collapse this tree' and 'Expand next level all' to context-menu.
* Add preferences of expand tree at first time.
* Add plugin setting for server/client processing mode switch. (server mode default)  
Server mode is faster than client mode, but server mode is tradeoff other subtask's plugin. (for exsample 'subtask_list_columns' plugin)

## Compatibility

Supports Redmine 6.0.x and 6.1.x. The existing rendering paths for Redmine
3.2, 3.3, 3.4 and 4.0 are retained.

Redmine 6.x compatibility checks:

* Ruby checks against the upstream `6.0-stable` and `6.1-stable` subtask render methods.
* Chromium interaction checks with jQuery 3.7.1, in server and client processing modes.
* Initial expansion preferences, individual trees, all trees, context menus and nesting beyond ten levels.
* Preservation of Redmine 6.0 date columns, Redmine 6.1 configurable columns and table headers, and native subtask action buttons.

These checks use isolated rendering and browser fixtures. A complete Redmine
application with a database was not available for integration testing.

Previously tested on:
* 3.2.9
* 3.3.6
* 3.4.8
* 4.0.1

## Installation

1. Follow the Redmine plugin installation steps at: http://www.redmine.org/wiki/redmine/Plugins
2. This plugin has no database migrations.
3. If your deployment precompiles assets, rebuild them after installing or upgrading the plugin: `bundle exec rake assets:precompile RAILS_ENV=production`.
4. Restart your Redmine web server and refresh the browser to load the updated assets.

## Redmine 6.x implementation notes

* Plugin files use absolute dependency paths and the hook follows its Zeitwerk namespace. Patches use `prepend` and are applied idempotently when Redmine loads or reloads the plugin.
* Server mode decorates the native Redmine 6.x table using Redmine's existing Nokogiri dependency. Columns, headers, permissions and action buttons remain controlled by Redmine.
* Client mode adds tree metadata to the native table in the browser. Both modes share the same controls, scoped to `#issue_tree` so related issue tables are unaffected.
* Tree arrows use CSS rather than relative links to Redmine PNG images, making them independent of Propshaft's asset paths.
* The server mode setting accepts existing boolean values and persisted checkbox strings. Unchecking it explicitly saves the client mode selection.

Upstream references used for this update:

* [Redmine 6.0 dependency and asset configuration](https://github.com/redmine/redmine/blob/6.0-stable/Gemfile)
* [Redmine 6.0 plugin loading and reloading](https://github.com/redmine/redmine/blob/6.0-stable/lib/redmine/plugin_loader.rb)
* [Redmine 6.0 native subtask rendering](https://github.com/redmine/redmine/blob/6.0-stable/app/helpers/issues_helper.rb)
* [Redmine 6.1 native subtask rendering](https://github.com/redmine/redmine/blob/6.1-stable/app/helpers/issues_helper.rb)
* [Redmine 6.0 preference persistence and safe attributes](https://github.com/redmine/redmine/blob/6.0-stable/app/models/user_preference.rb)
