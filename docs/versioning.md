# Versions

The project follows [Semantic Versioning](https://semver.org/) with one number for all themes. It is not the number of a
library: that one is in the first line of each stylesheet.

What must keep working from one version to the next: the names of the files, the `--at-*` variables, and the supported
versions of authentik and of the libraries.

| Change                                                                                      | Number |
| ------------------------------------------------------------------------------------------- | ------ |
| A fix, or an update of a library that hardly shows                                          | patch  |
| Another theme, another version of authentik, a new major version of a library               | minor  |
| A theme, a file name or a variable is removed or renamed, a version of authentik is dropped | major  |

Before 1.0.0 a minor version may do what is said for a major one.
