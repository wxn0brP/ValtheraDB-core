# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [0.13.3](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.13.2...v0.13.3) (2026-12-18)


### Features

* FileCpu.addBulk ([2e9bc85](https://github.com/wxn0brP/ValtheraDB-core/commit/2e9bc85d707d54ac7ea789b58346aab37d2dc969))


### Bug Fixes

* bugs & edge cases ([01b20f1](https://github.com/wxn0brP/ValtheraDB-core/commit/01b20f1294ca3b8ad76e94c39b4bdbb4c15e0811))

### [0.13.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.13.1...v0.13.2) (2026-12-16)


### Bug Fixes

* transaction ([dcd8537](https://github.com/wxn0brP/ValtheraDB-core/commit/dcd8537be8fd2abef6ef57edd4c729cef0af12ce))

### [0.13.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.13.0...v0.13.1) (2026-12-16)


### Features

* compile query ([ba93869](https://github.com/wxn0brP/ValtheraDB-core/commit/ba938698e30c57acd36cc435dd07499d78927370))

## [0.13.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.13.0-alpha.0...v0.13.0) (2026-11-25)

## [0.13.0-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.21...v0.13.0-alpha.0) (2026-11-22)


### ⚠ BREAKING CHANGES

* enable query validation by default and drop runtime guards
* enable strict types by default
* remove deprecated code

### Features

* enable strict types by default ([b15a36d](https://github.com/wxn0brP/ValtheraDB-core/commit/b15a36dfa3f2d5087a2da95980bd3bc62c907c83))


* enable query validation by default and drop runtime guards ([c6eacd2](https://github.com/wxn0brP/ValtheraDB-core/commit/c6eacd29a225d5a9e2e5aef274566d2cfaa0889f))
* remove deprecated code ([28a7010](https://github.com/wxn0brP/ValtheraDB-core/commit/28a7010fcc7a918f0c60f2d558cc62188bdcaa33))

### [0.12.21](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.20...v0.12.21) (2026-11-21)


### Features

* validate query ([9ed6039](https://github.com/wxn0brP/ValtheraDB-core/commit/9ed60397ff78ebc15c005401ea065821bb7ea3dd))


### Bug Fixes

* count ([3b8f4e6](https://github.com/wxn0brP/ValtheraDB-core/commit/3b8f4e61a364269d027529ae4538b103bed32fd4))
* validator ([0583c21](https://github.com/wxn0brP/ValtheraDB-core/commit/0583c21afecb766f71b20d8d198ea5cea8965191))

### [0.12.20](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.19...v0.12.20) (2026-11-18)


### Features

* .type and .data accessors on updateOneOrAdd/toggleOne results ([b061d57](https://github.com/wxn0brP/ValtheraDB-core/commit/b061d5739479ee9bb3989a17700cf1ee73b1ded5))

### [0.12.19](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.18...v0.12.19) (2026-11-04)


### Bug Fixes

* harden query and updater validation ([c138bbb](https://github.com/wxn0brP/ValtheraDB-core/commit/c138bbb23baa8852dbfc34b3036844fb7994185d))

### [0.12.18](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.17...v0.12.18) (2026-11-04)

### [0.12.17](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.16...v0.12.17) (2026-11-03)


### Features

* custom id gen ([f315940](https://github.com/wxn0brP/ValtheraDB-core/commit/f315940a279ab00eec2deaf70f8d38ffd5a36775))

### [0.12.16](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.15...v0.12.16) (2026-11-02)


### Features

* rebuild kind op ([198dde1](https://github.com/wxn0brP/ValtheraDB-core/commit/198dde19694fc5294ad49fb50f86000a677fe681))
* strict query types ([51588ce](https://github.com/wxn0brP/ValtheraDB-core/commit/51588ceb84df3f29c7a7d0445fbe00bb795b748a))


### Bug Fixes

* transaction ([35bff2d](https://github.com/wxn0brP/ValtheraDB-core/commit/35bff2d31ac706bf736985f349d0209d1a20e7d0))

### [0.12.15](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.14...v0.12.15) (2026-10-31)


### Bug Fixes

* clear collection cache on transaction removeCollection ([6275027](https://github.com/wxn0brP/ValtheraDB-core/commit/627502734fee418acc2c357d90ac0ed4cc78a2a6))
* transaction lock ([dfbdab8](https://github.com/wxn0brP/ValtheraDB-core/commit/dfbdab8f89c7ecfe2f05093c6a4a01a0586e3d3a))

### [0.12.14](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.13...v0.12.14) (2026-10-28)


### Features

* deprecate function search/updater ([b069d50](https://github.com/wxn0brP/ValtheraDB-core/commit/b069d5043f15393e5d7aba325459b3c1414c3dcc))
* deprecate string patterns in $regex ([db54dec](https://github.com/wxn0brP/ValtheraDB-core/commit/db54decd3151744f89b3ed847746b85e1167c772))

### [0.12.13](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.12...v0.12.13) (2026-10-22)


### Bug Fixes

* harden prototype and paths ([9b7f1ed](https://github.com/wxn0brP/ValtheraDB-core/commit/9b7f1edc55f99b1d744e81aecc04c69a59de95ce))
* MultiBackend ([8accd0c](https://github.com/wxn0brP/ValtheraDB-core/commit/8accd0cc426da145e5da33978e5d8ba79abbbe98))

### [0.12.12](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.11...v0.12.12) (2026-10-17)


### Features

* accept collection object in collection methods ([53b2859](https://github.com/wxn0brP/ValtheraDB-core/commit/53b28591ae5c56ea5fce808e3a40b91ca7bc86a9))
* improve plugin api ([72441e6](https://github.com/wxn0brP/ValtheraDB-core/commit/72441e6e9ffdcaeda861367dfd1bb4faae25c8f0))

### [0.12.11](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.10...v0.12.11) (2026-10-16)


### Features

* beginTransaction wants collections ([363c64e](https://github.com/wxn0brP/ValtheraDB-core/commit/363c64edc227b73eca36887fd04cdf41f384ab8e))

### [0.12.10](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.10-alpha.0...v0.12.10) (2026-10-15)

### [0.12.10-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.9...v0.12.10-alpha.0) (2026-10-14)


### Features

* adapter capabilities ([ee79366](https://github.com/wxn0brP/ValtheraDB-core/commit/ee793667a11cd9473beac7b225852e19a75795c2))
* unified error handling ([56a6505](https://github.com/wxn0brP/ValtheraDB-core/commit/56a6505d0c0519a894bc53a68b1a738f65e3af01))

### [0.12.9](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.8...v0.12.9) (2026-10-12)


### Bug Fixes

* smart executor type ([fb38e91](https://github.com/wxn0brP/ValtheraDB-core/commit/fb38e917378e5f2c2d6debb747cbf7324bfd2675))

### [0.12.8](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.8-alpha.1...v0.12.8) (2026-10-09)

### [0.12.8-alpha.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.8-alpha.0...v0.12.8-alpha.1) (2026-10-09)


### Features

* removeIndex ([f10a6e5](https://github.com/wxn0brP/ValtheraDB-core/commit/f10a6e5c5a7a663c2d2e8ce1bf374d0bf3c8dbf9))

### [0.12.8-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.7...v0.12.8-alpha.0) (2026-10-08)


### Features

* bulkAdd ([5573e43](https://github.com/wxn0brP/ValtheraDB-core/commit/5573e432c9ba2f55baa8b780b7681b7d0f63bbb5))
* db count ([4e52680](https://github.com/wxn0brP/ValtheraDB-core/commit/4e526808e53d2d5a93613c69386e14ed8cdfe886))
* strictNullChecks ([cfeb086](https://github.com/wxn0brP/ValtheraDB-core/commit/cfeb0863679e4a70710c0dc81f739e515ce0c38c))

### [0.12.7](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.6...v0.12.7) (2026-10-03)


### Bug Fixes

* collection findOne return type ([2096546](https://github.com/wxn0brP/ValtheraDB-core/commit/20965464058ec73c446ad61614c1fefadf47ccf8))

### [0.12.6](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.5...v0.12.6) (2026-10-03)


### Features

* collection-scoped plugin registration ([e0974ee](https://github.com/wxn0brP/ValtheraDB-core/commit/e0974ee49011c56ef2af32c794ad46df30083e2a))


### Bug Fixes

* db constructor & adapter close ([db17f8b](https://github.com/wxn0brP/ValtheraDB-core/commit/db17f8b1b80af1ae77fc7c262e74540273e17c26))
* regex & exists ([807d43f](https://github.com/wxn0brP/ValtheraDB-core/commit/807d43fd3fd8ed417d85ee5d9d67277f5c8eda27))
* relations ([7bdee51](https://github.com/wxn0brP/ValtheraDB-core/commit/7bdee51f17f18587ed8982d55338021d68b7bb6a))
* RoutedStorage & MultiBackend ([ebcd2b9](https://github.com/wxn0brP/ValtheraDB-core/commit/ebcd2b950c719b6b524c1b44fb112938b9c66913))

### [0.12.5](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.4...v0.12.5) (2026-09-30)


### Bug Fixes

* transaction lock ([9e51316](https://github.com/wxn0brP/ValtheraDB-core/commit/9e51316181b57c670a55787a5c828c7af1b5bd50))

### [0.12.4](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.4-alpha.2...v0.12.4) (2026-09-25)

### [0.12.4-alpha.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.4-alpha.1...v0.12.4-alpha.2) (2026-09-24)


### Features

* index interface ([dd32a60](https://github.com/wxn0brP/ValtheraDB-core/commit/dd32a609fabe54a5ffc1854c5a7e6f01e59efdc2))

### [0.12.4-alpha.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.4-alpha.0...v0.12.4-alpha.1) (2026-09-22)


### Features

* rebuild transaction ([497763a](https://github.com/wxn0brP/ValtheraDB-core/commit/497763afcf212ce1251e7400504a7aa1bb390e44))


### Bug Fixes

* emitter type ([c01df1d](https://github.com/wxn0brP/ValtheraDB-core/commit/c01df1d177ad354ff7b9e79a5d2e57c65315aec4))
* transaction ([8f60d4d](https://github.com/wxn0brP/ValtheraDB-core/commit/8f60d4d57fedea805d675468a70940f5ee7f8eaf))

### [0.12.4-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.3...v0.12.4-alpha.0) (2026-09-13)


### Features

* experimental transaction ([201fcf9](https://github.com/wxn0brP/ValtheraDB-core/commit/201fcf95ec17ca04d5081b9bd42fa9d84392b8d0))
* manual disable aware executor ([85f3a04](https://github.com/wxn0brP/ValtheraDB-core/commit/85f3a045be76abc6e62b7c041d4757d8f88ebc14))

### [0.12.3](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.2...v0.12.3) (2026-09-12)


### Features

* n1 relation ([e17c998](https://github.com/wxn0brP/ValtheraDB-core/commit/e17c998f51b7a2aaeebad1e4a90c2a7b6e63b7d3))

### [0.12.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.2-alpha.0...v0.12.2) (2026-08-27)


### Features

* ActionsBase version ([7eaffca](https://github.com/wxn0brP/ValtheraDB-core/commit/7eaffca860adfdff3ec5d8243e784a8b469b4313))

### [0.12.2-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.1...v0.12.2-alpha.0) (2026-08-26)

### [0.12.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.0...v0.12.1) (2026-08-26)

## [0.12.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.0-alpha.2...v0.12.0) (2026-08-20)

## [0.12.0-alpha.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.0-alpha.1...v0.12.0-alpha.2) (2026-08-20)


### Bug Fixes

* array concatenation in $merge ([0cc0724](https://github.com/wxn0brP/ValtheraDB-core/commit/0cc0724c991d11dcc0ff84e91d09a8ac9c5cffc7))
* clear collection cache on removeCollection ([514593f](https://github.com/wxn0brP/ValtheraDB-core/commit/514593f5896387cd863dce2299f664e8a6393089))
* compareSafe ([acba28a](https://github.com/wxn0brP/ValtheraDB-core/commit/acba28a5a4854e933fb162fe8682e9bf4a472b2e))

## [0.12.0-alpha.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.12.0-alpha.0...v0.12.0-alpha.1) (2026-08-18)


### Features

* e2e tests for memory adapter ([0272925](https://github.com/wxn0brP/ValtheraDB-core/commit/02729252f7b604bf1347c6a04fa057d3f789fb74))


### Bug Fixes

* findUtil early return ([7d3b4f6](https://github.com/wxn0brP/ValtheraDB-core/commit/7d3b4f69574e021b4a29595ffc2fa6972f87b1c3))
* gt/lt/gte/lte string + number = error ([359768a](https://github.com/wxn0brP/ValtheraDB-core/commit/359768a007b0e9d9088ec826c4b5822e35535849))

## [0.12.0-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.6...v0.12.0-alpha.0) (2026-08-09)


### ⚠ BREAKING CHANGES

* Collection managements
* remove deprecated code
* object reference

### Features

* Infinity limit ([5df4f36](https://github.com/wxn0brP/ValtheraDB-core/commit/5df4f36daba18f1b88fe18d7ecd8a0ee0f2bb516))


### Bug Fixes

* unit tests ([fbf2182](https://github.com/wxn0brP/ValtheraDB-core/commit/fbf2182238c638ec16c8b2703d6ffefb3e79cae1))


* Collection managements ([b790e8b](https://github.com/wxn0brP/ValtheraDB-core/commit/b790e8bf0b707202f518f65546f026e6d7b3e178))
* object reference ([9aaa31d](https://github.com/wxn0brP/ValtheraDB-core/commit/9aaa31d1173c911f4625285c0c3ba467d38ae561))
* remove deprecated code ([134e1fe](https://github.com/wxn0brP/ValtheraDB-core/commit/134e1fe01d51ba8fcba3f1b895d5447235c1ad60))

### [0.11.6](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.5...v0.11.6) (2026-08-07)


### Features

* adapterOpts ([a1bc7c3](https://github.com/wxn0brP/ValtheraDB-core/commit/a1bc7c320d2dd348616beb63a56476568725dbad))
* add idKey to ValtheraClass opts ([4261cb2](https://github.com/wxn0brP/ValtheraDB-core/commit/4261cb2c5a75b310eebec0fe1a87d0853f6ff734))
* improve findUtil ([3e1eb11](https://github.com/wxn0brP/ValtheraDB-core/commit/3e1eb111fb161607875141a0a8d7ae669a3e8353))
* improve hasFieldsAdavnced ([5e69f4d](https://github.com/wxn0brP/ValtheraDB-core/commit/5e69f4d5a4ac174a99d38b43a111eb1ddfbee9dd))
* improve sort by ids ([b1f50b6](https://github.com/wxn0brP/ValtheraDB-core/commit/b1f50b6971e254e74f9d0d1dba7a8f43ffa3c681))
* support custom id key ([1b6e0dd](https://github.com/wxn0brP/ValtheraDB-core/commit/1b6e0ddc5479b6318ae267fda972946b04414962))


### Bug Fixes

* sort by ids type ([321f982](https://github.com/wxn0brP/ValtheraDB-core/commit/321f982e2c951e0ef6b22c47c8e4cf4164ac7a6c))

### [0.11.5](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.5-alpha.2...v0.11.5) (2026-07-10)

### [0.11.5-alpha.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.5-alpha.1...v0.11.5-alpha.2) (2026-07-10)


### Features

* rebuild plugins ([392ce2c](https://github.com/wxn0brP/ValtheraDB-core/commit/392ce2caefed3178963f8a535482317ec077de01))

### [0.11.5-alpha.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.5-alpha.0...v0.11.5-alpha.1) (2026-07-09)

### [0.11.5-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.4...v0.11.5-alpha.0) (2026-07-09)


### Features

* nested path select & exclude ([ddc4a41](https://github.com/wxn0brP/ValtheraDB-core/commit/ddc4a41f56bf6345e25c156a05600db1785760df))
* plugin ([4ffe0c3](https://github.com/wxn0brP/ValtheraDB-core/commit/4ffe0c3d27c6fd8d3150fa456a079ed6b85cf512))
* plugin init ([9efdba7](https://github.com/wxn0brP/ValtheraDB-core/commit/9efdba7d94e7953cb9b52120e28af66ad0d3eec7))

### [0.11.4](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.4-alpha.2...v0.11.4) (2026-07-08)

### [0.11.4-alpha.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.4-alpha.1...v0.11.4-alpha.2) (2026-07-05)


### Bug Fixes

* rejection by executor in case of error ([c798b35](https://github.com/wxn0brP/ValtheraDB-core/commit/c798b351447a49084418a10e638c2b8b3f316dbc))

### [0.11.4-alpha.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.4-alpha.0...v0.11.4-alpha.1) (2026-07-03)


### Bug Fixes

* lazy load adapters ([5a6944d](https://github.com/wxn0brP/ValtheraDB-core/commit/5a6944dfaeb723c05d05f528bb7c0e33c46fede6))

### [0.11.4-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.3...v0.11.4-alpha.0) (2026-07-03)


### Features

* lazy load adapters ([b2d5901](https://github.com/wxn0brP/ValtheraDB-core/commit/b2d590130baa6f7d3bd70750108012fe15730311))

### [0.11.3](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.2...v0.11.3) (2026-07-02)


### Bug Fixes

* findUtil reverse array data ([f525a08](https://github.com/wxn0brP/ValtheraDB-core/commit/f525a081a74408460be98501fc423382af43448e))

### [0.11.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.1...v0.11.2) (2026-07-02)

### [0.11.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.1-alpha.2...v0.11.1) (2026-06-11)

### [0.11.1-alpha.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.1-alpha.1...v0.11.1-alpha.2) (2026-06-05)


### Features

* add close to ValtheraClass & ActionsBase ([3091c55](https://github.com/wxn0brP/ValtheraDB-core/commit/3091c5525f612e3dae41ee9b1bb6d6d9f7a4749d))

### [0.11.1-alpha.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.1-alpha.0...v0.11.1-alpha.1) (2026-06-03)


### Features

* add fileCpuOpts to findUtil ([fda146a](https://github.com/wxn0brP/ValtheraDB-core/commit/fda146aed8333845f23fad6a566c36b59091214c))
* add opts to FileCpu ([390e6ee](https://github.com/wxn0brP/ValtheraDB-core/commit/390e6ee993a2d7a2d5263782fbe119255798376a))

### [0.11.1-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.0...v0.11.1-alpha.0) (2026-05-27)


### Features

* improve VQuery ([203947a](https://github.com/wxn0brP/ValtheraDB-core/commit/203947aa4f8bd0a056eab47393a275685e7dec96))

## [0.11.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.0-alpha.4...v0.11.0) (2026-05-17)

## [0.11.0-alpha.4](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.0-alpha.3...v0.11.0-alpha.4) (2026-05-16)


### Bug Fixes

* findUtil ([c5568ae](https://github.com/wxn0brP/ValtheraDB-core/commit/c5568ae4a353f255d05d3e5563c1eafbf3a2d46a))

## [0.11.0-alpha.3](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.0-alpha.2...v0.11.0-alpha.3) (2026-05-16)


### ⚠ BREAKING CHANGES

* process entry functions

* process entry functions ([58e3c86](https://github.com/wxn0brP/ValtheraDB-core/commit/58e3c8681e1f772b452c9af96762501912372066))

## [0.11.0-alpha.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.0-alpha.1...v0.11.0-alpha.2) (2026-05-14)


### ⚠ BREAKING CHANGES

* updateObjectAdvanced

### Bug Fixes

* updateObjectAdvanced ([371cf41](https://github.com/wxn0brP/ValtheraDB-core/commit/371cf4147fa8e01b3903ebc2a2e793ac8c772300))

## [0.11.0-alpha.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.11.0-alpha.0...v0.11.0-alpha.1) (2026-05-06)


### ⚠ BREAKING CHANGES

* smart executor & fix executor

### Features

* smart executor & fix executor ([8abe10d](https://github.com/wxn0brP/ValtheraDB-core/commit/8abe10d83d4fcc0b8a22e35ac490730c258ff878))

## [0.11.0-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.10.4...v0.11.0-alpha.0) (2026-05-05)


### ⚠ BREAKING CHANGES

* remove deprecated code

### Features

* add aggregation and improve findUtil ([9d12c9f](https://github.com/wxn0brP/ValtheraDB-core/commit/9d12c9f8ea825eb08c690dc6b0e561d0c1b8d9dd))


* remove deprecated code ([fce21c8](https://github.com/wxn0brP/ValtheraDB-core/commit/fce21c84e2a2163869e88af36af73ac4adca566a))

### [0.10.4](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.10.3...v0.10.4) (2026-04-15)


### Bug Fixes

* search opts types ([ecba233](https://github.com/wxn0brP/ValtheraDB-core/commit/ecba2332f16a9c942a7497d955029b313223b8bd))

### [0.10.3](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.10.2...v0.10.3) (2026-04-09)

### [0.10.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.10.1...v0.10.2) (2026-03-30)


### Bug Fixes

* ValtheraClass.ensure/isset collection runtime parametrs ([d9f1db8](https://github.com/wxn0brP/ValtheraDB-core/commit/d9f1db80e1eb2172a5192e45bafecaadd31ee65d))
* ValtheraClass.removeCollection & ValtheraMemory ([4f18965](https://github.com/wxn0brP/ValtheraDB-core/commit/4f189654492cfec0a293faf24e681b3cddd49442))

### [0.10.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.10.0...v0.10.1) (2026-03-21)

## [0.10.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.10.0-alpha.1...v0.10.0) (2026-03-20)

## [0.10.0-alpha.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.10.0-alpha.0...v0.10.0-alpha.1) (2026-03-08)


### ⚠ BREAKING CHANGES

* break file cpu api

### Features

* break file cpu api ([d34a99b](https://github.com/wxn0brP/ValtheraDB-core/commit/d34a99b28e2adb71112e18916720229ec9897783))

## [0.10.0-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.9.0...v0.10.0-alpha.0) (2026-03-07)


### ⚠ BREAKING CHANGES

* break file cpu api & actions api

### Features

* break file cpu api & actions api ([9da3e52](https://github.com/wxn0brP/ValtheraDB-core/commit/9da3e52dddf0277fc86ffa457f26317765fd3fb5))

## [0.9.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.8.2...v0.9.0) (2026-02-17)


### ⚠ BREAKING CHANGES

* remove and update api

### Features

* add VQuery generic and fix ValtheraClass types ([e3c8dc3](https://github.com/wxn0brP/ValtheraDB-core/commit/e3c8dc3fc935bd6c7a01534cb4ca4197ab3065b1))


### Bug Fixes

* collection types ([412fa80](https://github.com/wxn0brP/ValtheraDB-core/commit/412fa8045a072899d83f65f374549d1fe63d11c8))


* remove and update api ([03ad1e5](https://github.com/wxn0brP/ValtheraDB-core/commit/03ad1e520e03caee65ba6dffd3e517ebb6323658))

### [0.8.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.8.1...v0.8.2) (2026-02-17)


### Bug Fixes

* ValtheraCompatible missing c<T> ([b356df9](https://github.com/wxn0brP/ValtheraDB-core/commit/b356df980c02e63845de5cd0c30949ec146099d3))

### [0.8.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.8.0...v0.8.1) (2026-02-16)


### Bug Fixes

* id_gen ([be4371e](https://github.com/wxn0brP/ValtheraDB-core/commit/be4371ed9577b92378dfabbf77cb65d703a2ee37))

## [0.8.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.7.0...v0.8.0) (2026-02-16)


### ⚠ BREAKING CHANGES

* return result objects from updateOneOrAdd and toggleOne

### Features

* return result objects from updateOneOrAdd and toggleOne ([b37f6e5](https://github.com/wxn0brP/ValtheraDB-core/commit/b37f6e56abdd04b5e1a66d0508dd8d4dcff86ea5))

## [0.7.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.6.1...v0.7.0) (2026-02-14)


### ⚠ BREAKING CHANGES

* change toggleOne api

### Features

* change toggleOne api ([8ae4872](https://github.com/wxn0brP/ValtheraDB-core/commit/8ae4872f64e4ac237a1f6c2ecb7b21e6e0305a99))

### [0.6.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.6.0...v0.6.1) (2026-02-14)


### Features

* make find.search optional ([5133e72](https://github.com/wxn0brP/ValtheraDB-core/commit/5133e723baa3b816ed5a8193860659dbcf0001f2))


### Bug Fixes

* collection add type ([b902573](https://github.com/wxn0brP/ValtheraDB-core/commit/b902573059b9922b880e6fa3ea8cdb7f3a68c0a0))

## [0.6.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.5.0...v0.6.0) (2026-02-14)


### ⚠ BREAKING CHANGES

* fix api

### Features

* fix api ([5ea8acf](https://github.com/wxn0brP/ValtheraDB-core/commit/5ea8acf3be3dba1aabad9bcef422d61b9fd4248f))
* update DbOpts ([7baecc6](https://github.com/wxn0brP/ValtheraDB-core/commit/7baecc6005fd8389a32e81ecaf98022935b78ead))

## [0.5.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.5.0-alpha.1...v0.5.0) (2026-02-13)


### Features

* update emitter ([6c4ed1e](https://github.com/wxn0brP/ValtheraDB-core/commit/6c4ed1e90ae3884aa8e507662d900695a085095e))

## [0.5.0-alpha.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.5.0-alpha.0...v0.5.0-alpha.1) (2026-02-10)

## [0.5.0-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.4.0...v0.5.0-alpha.0) (2026-02-10)


### ⚠ BREAKING CHANGES

* new api

### Features

* new api ([86f004a](https://github.com/wxn0brP/ValtheraDB-core/commit/86f004ad73fd94e45a24910c3c31d5803c820018))

## [0.4.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.3.2...v0.4.0) (2026-01-10)


### ⚠ BREAKING CHANGES

* change Id export style
* new collection mgr

### Features

* change Id export style ([83a0547](https://github.com/wxn0brP/ValtheraDB-core/commit/83a0547d1a00cb2a2713d52fcceb5f8be0f1348a))
* new collection mgr ([9a68bdf](https://github.com/wxn0brP/ValtheraDB-core/commit/9a68bdf5fe5924508c33f155f9fe27d7c02f930a))

### [0.3.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.3.1...v0.3.2) (2026-01-02)


### Bug Fixes

* types ([8b912d5](https://github.com/wxn0brP/ValtheraDB-core/commit/8b912d5602b4d1d70d69f9eff1c890f499e06490))

### [0.3.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.3.0...v0.3.1) (2025-12-23)


### Bug Fixes

* CollectionManager - make updateOneOrAdd options optional ([e2664e7](https://github.com/wxn0brP/ValtheraDB-core/commit/e2664e7476daf312294691581e69a02ce199f324))

## [0.3.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.3.0-alpha.0...v0.3.0) (2025-12-05)


### Features

* sortBy random() ([150863f](https://github.com/wxn0brP/ValtheraDB-core/commit/150863fcb2c25c6eb0f61d4065527f44e8c8e1cc))
* update event emitter ([6543a20](https://github.com/wxn0brP/ValtheraDB-core/commit/6543a205a6b3638b947975d10c8176b7c1b97f09))

## [0.3.0-alpha.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.12...v0.3.0-alpha.0) (2025-11-30)


### ⚠ BREAKING CHANGES

* fix
* find.max to find.limit
* ignore search special operators letter size
* deep update for advanced operators
* deep matching for search advanced operators

### Features

* change deepMerge ([66bf502](https://github.com/wxn0brP/ValtheraDB-core/commit/66bf502013481fb0a78009bdfad908a7a636bdb4))
* deep matching for search advanced operators ([8ce59e2](https://github.com/wxn0brP/ValtheraDB-core/commit/8ce59e213317a880a3eb4f41e3e8afeeff85e0c5))
* deep update for advanced operators ([5597ef6](https://github.com/wxn0brP/ValtheraDB-core/commit/5597ef6dddf42285b24d195229eee439cde9782c))
* find.max to find.limit ([7451bce](https://github.com/wxn0brP/ValtheraDB-core/commit/7451bce430ded05251b5e52b6023cb81b097cf00))
* ignore search special operators letter size ([1d71733](https://github.com/wxn0brP/ValtheraDB-core/commit/1d71733e4fea5fc283550208ba1c170a69ee24b9))


### Bug Fixes

* CollectionManager types ([247c371](https://github.com/wxn0brP/ValtheraDB-core/commit/247c37131597509daa5d2128a600ceca13cc7097))
* fix ([6aaae7e](https://github.com/wxn0brP/ValtheraDB-core/commit/6aaae7e78a27bf00aef2c1c878d64c5aa0920805))

### [0.2.12](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.11...v0.2.12) (2025-11-28)


### Bug Fixes

* CollectionManager toggleOne ([cd04c6c](https://github.com/wxn0brP/ValtheraDB-core/commit/cd04c6c0a802fb88f5ba4e3adfb4e986fb7f822a))

### [0.2.11](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.10...v0.2.11) (2025-11-28)


### Features

* refactor data assignment for update/toggle operations & fix bugs ([ab0d79c](https://github.com/wxn0brP/ValtheraDB-core/commit/ab0d79c9b0fd9cfa46152c14d27c94fd1be52d18))

### [0.2.10](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.9...v0.2.10) (2025-11-28)


### Bug Fixes

* toggleOne ([4326c96](https://github.com/wxn0brP/ValtheraDB-core/commit/4326c962700db358abc9dd15db05e9bf7a240308))

### [0.2.9](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.8...v0.2.9) (2025-11-28)


### Bug Fixes

* types for toggleOne ([dc8b027](https://github.com/wxn0brP/ValtheraDB-core/commit/dc8b0278f4ca9ed940fbd445d2d5e98dd620cd14))

### [0.2.8](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.7...v0.2.8) (2025-11-28)


### Features

* toggleOne ([18b41a5](https://github.com/wxn0brP/ValtheraDB-core/commit/18b41a57faefcc0ee602fdf526400c7fea838996))

### [0.2.7](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.6...v0.2.7) (2025-11-15)


### Bug Fixes

* ci ([6c3cc0c](https://github.com/wxn0brP/ValtheraDB-core/commit/6c3cc0c61388d2da7393c7018cc48ee7a27f940d))

### [0.2.6](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.5...v0.2.6) (2025-11-14)


### Features

* add more unit tests ([54b1ebf](https://github.com/wxn0brP/ValtheraDB-core/commit/54b1ebfcd352c231ed3d192c8e52d590b0bd8ec7))
* improve operators, id operations, refactor operators engine ([d2d855f](https://github.com/wxn0brP/ValtheraDB-core/commit/d2d855f399834d7a0809d26c8469802df4268278))
* improve update object engine ([e6ebaf7](https://github.com/wxn0brP/ValtheraDB-core/commit/e6ebaf7795e9f93297b6aff8f56faa78aa191196))
* unit tests ([bf0c4bd](https://github.com/wxn0brP/ValtheraDB-core/commit/bf0c4bd1ced39103e478600942bbe47a2e4b9eae))
* update types ([8b9c3de](https://github.com/wxn0brP/ValtheraDB-core/commit/8b9c3deb7fbb071824abb0add9b023c6be2dee0a))


### Bug Fixes

* $merge types ([de0b952](https://github.com/wxn0brP/ValtheraDB-core/commit/de0b952f99722a68d56fa5193d65d4e611f02b64))
* add missing operator to hasFieldsAdvanced ([6f67bf8](https://github.com/wxn0brP/ValtheraDB-core/commit/6f67bf8a6a16e0fa0e822cf734ef1d85e5ed4b63))
* operators ([5aa3c5e](https://github.com/wxn0brP/ValtheraDB-core/commit/5aa3c5ef8e76da4b3a82116b665c11c960afa4e8))
* update object ([e8ac826](https://github.com/wxn0brP/ValtheraDB-core/commit/e8ac826f3bf8bd6d358184325df0109c4d23e003))

### [0.2.5](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.4...v0.2.5) (2025-10-28)


### Bug Fixes

* nm relation find ([f211b59](https://github.com/wxn0brP/ValtheraDB-core/commit/f211b59c2e1eb9d86518dd4c1b449ed922c90490))

### [0.2.4](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.3...v0.2.4) (2025-10-13)


### Features

* "arg: Search" to "search: Search" ([223f338](https://github.com/wxn0brP/ValtheraDB-core/commit/223f338cb4d0fa1828311744f9d98f7e7a4f396c))
* number id (auto id++) ([7afb6cf](https://github.com/wxn0brP/ValtheraDB-core/commit/7afb6cf99b741a41082bb1515735a135346c5f79))


### Bug Fixes

* ci ([bcb156f](https://github.com/wxn0brP/ValtheraDB-core/commit/bcb156f2a6ca83058ceaf3ac320b0b9a3521ce10))
* updater in CustomFileCpu ([9080ce0](https://github.com/wxn0brP/ValtheraDB-core/commit/9080ce0ae889c58eff34d4527ce9355291cb3605))

### [0.2.3](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.2...v0.2.3) (2025-09-21)


### Features

* multi storage ([86bd45a](https://github.com/wxn0brP/ValtheraDB-core/commit/86bd45af23b935d3c4cb45c34799bce154398f3a))
* regex | string ([b594bba](https://github.com/wxn0brP/ValtheraDB-core/commit/b594bbaeafbda7034afbc195ebc790426872eb4f))

### [0.2.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.1...v0.2.2) (2025-09-18)


### Features

* updateOneOrAdd make opts optional ([422d366](https://github.com/wxn0brP/ValtheraDB-core/commit/422d3660548465e61ccfc57ff5081b2bf45acacb))

### [0.2.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.2.0...v0.2.1) (2025-09-18)


### Features

* updateOneOrAdd make opts optional ([9f52010](https://github.com/wxn0brP/ValtheraDB-core/commit/9f52010a77762ec7f9197972c2713c9d6d3f931f))

## [0.2.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.1.6...v0.2.0) (2025-09-18)


### ⚠ BREAKING CHANGES

* update api

### Features

* update api ([b3737e3](https://github.com/wxn0brP/ValtheraDB-core/commit/b3737e32708c99cacb4f663fda59ec23217a2d5c))

### [0.1.6](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.1.5...v0.1.6) (2025-09-01)


### Features

* add RoutedStorage with multi-backend routing ([9287fcb](https://github.com/wxn0brP/ValtheraDB-core/commit/9287fcb68e0b91c3d8e99dcd64d1152f81ffea3f))


### Bug Fixes

* sort id ([1843051](https://github.com/wxn0brP/ValtheraDB-core/commit/18430517893487f66637e634db10d90a61d89382))

### [0.1.5](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.1.4...v0.1.5) (2025-08-04)

### [0.1.4](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.1.3...v0.1.4) (2025-08-02)


### Features

* types & event emitter ([513b24e](https://github.com/wxn0brP/ValtheraDB-core/commit/513b24ef1874104be52eb15f62646c026b4c0b38))

### [0.1.3](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.1.2...v0.1.3) (2025-07-27)


### Features

* sort id ([37c1dca](https://github.com/wxn0brP/ValtheraDB-core/commit/37c1dcaafc6c55c035b3942004f41c434e77ac2d))

### [0.1.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.1.1...v0.1.2) (2025-07-24)


### Bug Fixes

* forge ([86d6b95](https://github.com/wxn0brP/ValtheraDB-core/commit/86d6b95b6cdb1ae2a5eeeeafd587538ed27638fb))

### [0.1.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.1.0...v0.1.1) (2025-07-24)


### Features

* forge types ([9143329](https://github.com/wxn0brP/ValtheraDB-core/commit/9143329869751585a331735b64070f658b6eb96d))

## [0.1.0](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.0.7...v0.1.0) (2025-07-23)


### ⚠ BREAKING CHANGES

* update api

### Features

* add generic types to CollectionManager ([5e08625](https://github.com/wxn0brP/ValtheraDB-core/commit/5e08625c95a5e6838b7077d7d02ae25e3dea8cf9))
* update api ([34f5fc0](https://github.com/wxn0brP/ValtheraDB-core/commit/34f5fc055524c8cb054c1d69fad6acef9daa1fb5))


### Bug Fixes

* CollectionManager ([238d3b3](https://github.com/wxn0brP/ValtheraDB-core/commit/238d3b3d4812d1bad597479eb5f9cd99079dd513))

### [0.0.7](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.0.6...v0.0.7) (2025-07-21)


### Features

* make search optional on find and findOne (ValtheraClass) ([53c55f9](https://github.com/wxn0brP/ValtheraDB-core/commit/53c55f968eee45ab4da8f7b4f975518d05bdbcb1))

### [0.0.6](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.0.5...v0.0.6) (2025-07-21)


### Bug Fixes

* types ([8862a55](https://github.com/wxn0brP/ValtheraDB-core/commit/8862a556fb08fa76382870dee10977feba7efcce))

### [0.0.5](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.0.4...v0.0.5) (2025-07-21)


### Bug Fixes

* relation types ([44d2603](https://github.com/wxn0brP/ValtheraDB-core/commit/44d2603e3f4312c20bad9a384a6fbdb04ac45925))

### [0.0.4](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.0.3...v0.0.4) (2025-07-21)


### Features

* add generic types to Search, Updater, etc ([80f0456](https://github.com/wxn0brP/ValtheraDB-core/commit/80f0456cde14eed10d8d4eafcf2b560ae29d671f))

### [0.0.3](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.0.2...v0.0.3) (2025-07-13)

### [0.0.2](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.0.1...v0.0.2) (2025-07-12)

### 0.0.1 (2025-07-12)

### [0.0.1](https://github.com/wxn0brP/ValtheraDB-core/compare/v0.0.2...v0.0.1) (2025-07-12)

### 0.0.2 (2025-07-12)
