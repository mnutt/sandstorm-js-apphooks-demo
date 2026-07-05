@0x8b4a6795f5969f08;

using Spk = import "/sandstorm/package.capnp";

const myCommand :Spk.Manifest.Command = (
  # Classic Sandstorm command. The supervisor passes its Cap'n Proto RPC
  # connection as fd 3; this app speaks Grain.MainView/WebSession directly.
  argv = ["/usr/bin/node", "/opt/app/src/main.js"],
  environ = [
    (key = "PATH", value = "/usr/local/bin:/usr/bin:/bin"),
    (key = "HOME", value = "/var"),
    (key = "NODE_ENV", value = "production"),
    (key = "SANDSTORM", value = "1"),
  ]
);

const pkgdef :Spk.PackageDefinition = (
  id = "94hy5rdjhjh1dme5q6ek86y1wygs0xmmt4gqws1mgu5egkyqaujh",

  manifest = (
    appTitle = (defaultText = "Sandstorm JS AppHooks Demo"),
    appVersion = 0,
    appMarketingVersion = (defaultText = "0.1.0"),

    actions = [
      (
        nounPhrase = (defaultText = "Sandstorm JS AppHooks demo"),
        command = .myCommand
      )
    ],

    continueCommand = .myCommand,

    metadata = (
      license = (openSource = mit),
      categories = [productivity],
      shortDescription = (defaultText = "Cap'n Proto demo")
    )
  ),

  sourceMap = (
    searchPath = [
      ( sourcePath = "." ),
      ( sourcePath = "/",
        hidePaths = [
          "home", "proc", "sys", "run",
          "etc/passwd", "etc/hosts", "etc/host.conf",
          "etc/nsswitch.conf", "etc/resolv.conf"
        ]
      )
    ]
  ),

  fileList = "sandstorm-files.list",

  alwaysInclude = [
    "opt/app/package.json",
    "opt/app/package-lock.json",
    "opt/app/node_modules",
    "opt/app/src"
  ]
);
