import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '1fffa000504a4deb92aa6f93ff2d21c3'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'b428482559ee4f4ba7a10bb382feb02d'
                    }
                    'snake3d-menu': {
                        table: 'sys_app_application'
                        id: '77eb757132084e459eac881c7bf00887'
                    }
                    'snake3d-module-play': {
                        table: 'sys_app_module'
                        id: '96c17db613a4491fb983aed718da3599'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '19d58e1d4dfe4c99b36bc0048aa918eb'
                        key: {
                            application_file: '51e755bf25304024a54d2c07996776a0'
                            source_artifact: '6a3eb9e727b9498cb0d5aed1913ccdc9'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '1b0b050cadf341489c8bfb7f4daba552'
                        key: {
                            name: 'x_snc_snake3d/main'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '274219322ee94870b0a3519c7f6d8226'
                        key: {
                            application_file: '2fb145c165cf435ea38b885e39abd58e'
                            source_artifact: '6a3eb9e727b9498cb0d5aed1913ccdc9'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '2fb145c165cf435ea38b885e39abd58e'
                        key: {
                            endpoint: 'x_snc_snake3d_snake.do'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '51e755bf25304024a54d2c07996776a0'
                        key: {
                            name: 'x_snc_snake3d/vendor-three--a614e6df.js.map'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '5cf8621c132b4432898fa2a95d5aa3e5'
                        key: {
                            application_file: 'f5b1beaaa0534a44934c7a05dcbcf0ae'
                            source_artifact: '6a3eb9e727b9498cb0d5aed1913ccdc9'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '6a3eb9e727b9498cb0d5aed1913ccdc9'
                        key: {
                            name: 'x_snc_snake3d_snake.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'a90670b111ba4b789370862893b62ce3'
                        key: {
                            application_file: 'e1fc6117cc1f48cfbffdf921046e2ad8'
                            source_artifact: '6a3eb9e727b9498cb0d5aed1913ccdc9'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b4b444c6615241a3b13325f10fbeb8be'
                        key: {
                            application_file: '1b0b050cadf341489c8bfb7f4daba552'
                            source_artifact: '6a3eb9e727b9498cb0d5aed1913ccdc9'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'e1fc6117cc1f48cfbffdf921046e2ad8'
                        key: {
                            name: 'x_snc_snake3d/vendor-three--a614e6df'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'f5b1beaaa0534a44934c7a05dcbcf0ae'
                        key: {
                            name: 'x_snc_snake3d/main.js.map'
                        }
                    },
                ]
            }
        }
    }
}
