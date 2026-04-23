# Design Export Context

- Generated at: `2026-04-22T09:24:27.614Z`
- Document ID: `07cbbdcf-75d3-4654-b5b9-0abb49e849aa`
- Page count: 7

## Original Prompt

```text
a pfp style nft collection generation and minting app wothbin app purchases for access to some geatures..
```

## Theme (JSON)

```json
{
  "fonts": {
    "primary": "google:Urbanist",
    "secondary": "google:Poppins"
  },
  "colors": {
    "light": {
      "primary": "#0066FF",
      "on_primary": "#FFFFFF",
      "secondary": "#FF2D87",
      "on_secondary": "#FFFFFF",
      "accent": "#FFE500",
      "background": "#F8F8FF",
      "surface": "#FFFFFF",
      "on_surface": "#0A0A0F",
      "primary_text": "#0A0A0F",
      "secondary_text": "#4A4A5A",
      "hint": "#A0A0B0",
      "error": "#FF3B30",
      "on_error": "#FFFFFF",
      "success": "#00E676",
      "divider": "#E0E0E0",
      "transparent": "#00000000"
    },
    "dark": {
      "primary": "#0066FF",
      "on_primary": "#FFFFFF",
      "secondary": "#FF2D87",
      "on_secondary": "#FFFFFF",
      "accent": "#FFE500",
      "background": "#0A0A0F",
      "surface": "#16161F",
      "on_surface": "#FFFFFF",
      "primary_text": "#FFFFFF",
      "secondary_text": "#A0A0B0",
      "hint": "#4A4A5A",
      "error": "#FF453A",
      "on_error": "#FFFFFF",
      "success": "#00E676",
      "divider": "#26262F",
      "transparent": "#00000000"
    }
  },
  "text_styles": {
    "headline_large": {
      "font": "primary",
      "size": 34,
      "weight": 800,
      "height": 1.1
    },
    "headline_medium": {
      "font": "primary",
      "size": 28,
      "weight": 700,
      "height": 1.2
    },
    "title_large": {
      "font": "primary",
      "size": 22,
      "weight": 700,
      "height": 1.25
    },
    "title_medium": {
      "font": "primary",
      "size": 17,
      "weight": 600,
      "height": 1.3
    },
    "body_large": {
      "font": "secondary",
      "size": 17,
      "weight": 400,
      "height": 1.5
    },
    "body_medium": {
      "font": "secondary",
      "size": 15,
      "weight": 400,
      "height": 1.45
    },
    "body_small": {
      "font": "secondary",
      "size": 13,
      "weight": 400,
      "height": 1.4
    },
    "label_large": {
      "font": "primary",
      "size": 15,
      "weight": 700,
      "height": 1.3
    },
    "label_medium": {
      "font": "primary",
      "size": 13,
      "weight": 700,
      "height": 1.3
    },
    "label_small": {
      "font": "primary",
      "size": 11,
      "weight": 700,
      "height": 1.2
    }
  },
  "spacing": {
    "xs": 4,
    "sm": 8,
    "md": 16,
    "lg": 24,
    "xl": 32
  },
  "radii": {
    "sm": 8,
    "md": 16,
    "lg": 28,
    "full": 9999
  },
  "shadows": {
    "sm": {
      "color": "#0066FF33",
      "dx": 0,
      "dy": 4,
      "blur": 8,
      "spread": 0
    },
    "md": {
      "color": "#FF2D874D",
      "dx": 0,
      "dy": 8,
      "blur": 16,
      "spread": 0
    },
    "lg": {
      "color": "#00000066",
      "dx": 0,
      "dy": 12,
      "blur": 24,
      "spread": 0
    },
    "xl": {
      "color": "#FFE50033",
      "dx": 0,
      "dy": 16,
      "blur": 32,
      "spread": 0
    }
  }
}
```

## Pages

### 1. Landing

- Frame ID: `frame1`
- Original page prompt: "A vibrant landing page showing featured NFT collections and a get started button"
- Follow-up prompts: _None_

#### DslDocument (JSON)

```json
{
  "root": {
    "type": "scaffold",
    "properties": {
      "bg": {
        "color": {
          "color": "background"
        }
      }
    },
    "children": [
      {
        "type": "stack",
        "children": [
          {
            "type": "shader_fill",
            "properties": {
              "preset": {
                "stringVal": {
                  "value": "neonDusk"
                }
              },
              "gradient_angle": {
                "numberVal": {
                  "value": 135
                }
              },
              "color0": {
                "color": {
                  "color": "background"
                }
              },
              "color1": {
                "color": {
                  "color": "primary",
                  "opacityPercent": 30
                }
              },
              "color2": {
                "color": {
                  "color": "secondary",
                  "opacityPercent": 20
                }
              },
              "color3": {
                "stringVal": {
                  "value": "background"
                }
              },
              "color4": {
                "stringVal": {
                  "value": "background"
                }
              },
              "color5": {
                "stringVal": {
                  "value": "background"
                }
              },
              "color6": {
                "stringVal": {
                  "value": "background"
                }
              }
            },
            "editorId": "shaderfill1"
          },
          {
            "type": "column",
            "properties": {
              "scroll": {
                "boolVal": {
                  "value": true
                }
              },
              "cross_align": {
                "align": {
                  "named": "stretch"
                }
              }
            },
            "children": [
              {
                "type": "stack",
                "children": [
                  {
                    "type": "container",
                    "properties": {
                      "height": {
                        "px": {
                          "value": 500,
                          "isInfinity": false
                        }
                      },
                      "clip": {
                        "boolVal": {
                          "value": true
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "shader_wrap",
                        "properties": {
                          "preset": {
                            "stringVal": {
                              "value": "defaultRipple"
                            }
                          },
                          "frequency": {
                            "numberVal": {
                              "value": 1.2
                            }
                          },
                          "amplitude": {
                            "numberVal": {
                              "value": 0.8
                            }
                          },
                          "speed": {
                            "numberVal": {
                              "value": 0.5
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "image",
                            "properties": {
                              "source_desc": {
                                "imageSource": {
                                  "type": "IMAGE_SOURCE_TYPE_URL",
                                  "value": "https://dimg.dreamflow.cloud/v1/image/vibrant+3D+high+quality+NFT+character+art+neon+colors"
                                }
                              },
                              "fit": {
                                "stringVal": {
                                  "value": "cover"
                                }
                              },
                              "width": {
                                "px": {
                                  "value": "Infinity",
                                  "isInfinity": true
                                }
                              },
                              "height": {
                                "px": {
                                  "value": 500,
                                  "isInfinity": false
                                }
                              }
                            },
                            "editorId": "image3"
                          }
                        ],
                        "editorId": "shaderwrap1"
                      }
                    ],
                    "editorId": "container28"
                  },
                  {
                    "type": "container",
                    "properties": {
                      "height": {
                        "px": {
                          "value": 500,
                          "isInfinity": false
                        }
                      },
                      "gradient": {
                        "gradient": {
                          "type": "GRADIENT_TYPE_LINEAR",
                          "direction": "to_top",
                          "stops": [
                            {
                              "color": "background",
                              "position": 0
                            },
                            {
                              "color": "background/50",
                              "position": 50
                            },
                            {
                              "color": "transparent",
                              "position": 100
                            }
                          ]
                        }
                      }
                    },
                    "editorId": "container29"
                  },
                  {
                    "type": "container",
                    "properties": {
                      "height": {
                        "px": {
                          "value": 500,
                          "isInfinity": false
                        }
                      },
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 24,
                          "bottom": 40,
                          "left": 24
                        }
                      },
                      "align_child": {
                        "align": {
                          "named": "bottom_left"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "column",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "md"
                            }
                          },
                          "cross_align": {
                            "align": {
                              "named": "start"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "container",
                            "properties": {
                              "bg": {
                                "color": {
                                  "color": "accent"
                                }
                              },
                              "padding": {
                                "edgeInsets": {
                                  "top": 6,
                                  "right": 16,
                                  "bottom": 6,
                                  "left": 16
                                }
                              },
                              "radius": {
                                "radius": {
                                  "topLeft": 0,
                                  "topRight": 0,
                                  "bottomLeft": 0,
                                  "bottomRight": 0,
                                  "token": "full"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "text",
                                "properties": {
                                  "content": {
                                    "stringVal": {
                                      "value": "NEW DROP"
                                    }
                                  },
                                  "style": {
                                    "textStyle": {
                                      "styleName": "label_large"
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "background"
                                    }
                                  },
                                  "font_weight": {
                                    "numberVal": {
                                      "value": 900
                                    }
                                  }
                                },
                                "editorId": "text30"
                              }
                            ],
                            "editorId": "container31"
                          },
                          {
                            "type": "column",
                            "properties": {
                              "spacing": {
                                "stringVal": {
                                  "value": "xs"
                                }
                              },
                              "cross_align": {
                                "align": {
                                  "named": "start"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "text",
                                "properties": {
                                  "content": {
                                    "stringVal": {
                                      "value": "Mint Your"
                                    }
                                  },
                                  "style": {
                                    "textStyle": {
                                      "styleName": "headline_large"
                                    }
                                  },
                                  "font_weight": {
                                    "numberVal": {
                                      "value": 900
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "primary_text"
                                    }
                                  },
                                  "font_size": {
                                    "numberVal": {
                                      "value": 48
                                    }
                                  },
                                  "line_height": {
                                    "numberVal": {
                                      "value": 1
                                    }
                                  }
                                },
                                "editorId": "text31"
                              },
                              {
                                "type": "text",
                                "properties": {
                                  "content": {
                                    "stringVal": {
                                      "value": "Digital Soul"
                                    }
                                  },
                                  "style": {
                                    "textStyle": {
                                      "styleName": "headline_large"
                                    }
                                  },
                                  "font_weight": {
                                    "numberVal": {
                                      "value": 900
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "primary"
                                    }
                                  },
                                  "font_size": {
                                    "numberVal": {
                                      "value": 48
                                    }
                                  },
                                  "line_height": {
                                    "numberVal": {
                                      "value": 1
                                    }
                                  }
                                },
                                "editorId": "text32"
                              }
                            ],
                            "editorId": "column18"
                          },
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "Generate unique 1-of-1 characters with MintyGen's AI-driven trait engine."
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "body_large"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "secondary_text"
                                }
                              },
                              "max_lines": {
                                "numberVal": {
                                  "value": 2
                                }
                              }
                            },
                            "editorId": "text33"
                          }
                        ],
                        "editorId": "column17"
                      }
                    ],
                    "editorId": "container30"
                  }
                ],
                "editorId": "stack3"
              },
              {
                "type": "row",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 24,
                      "bottom": 0,
                      "left": 24
                    }
                  },
                  "spacing": {
                    "stringVal": {
                      "value": "md"
                    }
                  }
                },
                "children": [
                  {
                    "type": "expanded",
                    "children": [
                      {
                        "type": "@std.button",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Get Started"
                            }
                          },
                          "variant": {
                            "stringVal": {
                              "value": "primary"
                            }
                          },
                          "size": {
                            "stringVal": {
                              "value": "large"
                            }
                          },
                          "icon": {
                            "stringVal": {
                              "value": "auto_awesome_rounded"
                            }
                          }
                        },
                        "editorId": "stdbutton4"
                      }
                    ],
                    "editorId": "expanded8"
                  },
                  {
                    "type": "container",
                    "properties": {
                      "width": {
                        "px": {
                          "value": 60,
                          "isInfinity": false
                        }
                      },
                      "height": {
                        "px": {
                          "value": 60,
                          "isInfinity": false
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 24,
                          "topRight": 24,
                          "bottomLeft": 24,
                          "bottomRight": 24
                        }
                      },
                      "bg": {
                        "color": {
                          "color": "surface"
                        }
                      },
                      "border": {
                        "border": {
                          "width": 1,
                          "color": "divider"
                        }
                      },
                      "align_child": {
                        "align": {
                          "named": "center"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "icon",
                        "properties": {
                          "name": {
                            "icon": {
                              "name": "explore_rounded"
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          },
                          "size": {
                            "numberVal": {
                              "value": 28
                            }
                          }
                        },
                        "editorId": "icon10"
                      }
                    ],
                    "editorId": "container32"
                  }
                ],
                "editorId": "row16"
              },
              {
                "type": "column",
                "properties": {
                  "spacing": {
                    "stringVal": {
                      "value": "lg"
                    }
                  },
                  "padding": {
                    "edgeInsets": {
                      "top": 32,
                      "right": 0,
                      "bottom": 32,
                      "left": 0
                    }
                  }
                },
                "children": [
                  {
                    "type": "row",
                    "properties": {
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 24,
                          "bottom": 0,
                          "left": 24
                        }
                      },
                      "align": {
                        "align": {
                          "named": "space_between"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Trending Collections"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "title_large"
                            }
                          },
                          "font_weight": {
                            "numberVal": {
                              "value": 800
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          }
                        },
                        "editorId": "text34"
                      },
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "See All"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "label_large"
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary"
                            }
                          }
                        },
                        "editorId": "text35"
                      }
                    ],
                    "editorId": "row17"
                  },
                  {
                    "type": "row",
                    "properties": {
                      "scroll": {
                        "boolVal": {
                          "value": true
                        }
                      },
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 24,
                          "bottom": 0,
                          "left": 24
                        }
                      },
                      "spacing": {
                        "stringVal": {
                          "value": "md"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "@collection_card",
                        "properties": {
                          "name": {
                            "stringVal": {
                              "value": "Cyber Punks"
                            }
                          },
                          "floor": {
                            "stringVal": {
                              "value": "0.85"
                            }
                          },
                          "growth": {
                            "stringVal": {
                              "value": "12.4"
                            }
                          },
                          "img_desc": {
                            "stringVal": {
                              "value": "cyberpunk nft character portrait"
                            }
                          }
                        },
                        "editorId": "collectioncard1"
                      },
                      {
                        "type": "@collection_card",
                        "properties": {
                          "name": {
                            "stringVal": {
                              "value": "Neon Apes"
                            }
                          },
                          "floor": {
                            "stringVal": {
                              "value": "1.20"
                            }
                          },
                          "growth": {
                            "stringVal": {
                              "value": "8.2"
                            }
                          },
                          "img_desc": {
                            "stringVal": {
                              "value": "neon ape nft art"
                            }
                          }
                        },
                        "editorId": "collectioncard2"
                      },
                      {
                        "type": "@collection_card",
                        "properties": {
                          "name": {
                            "stringVal": {
                              "value": "Ghost Shells"
                            }
                          },
                          "floor": {
                            "stringVal": {
                              "value": "0.45"
                            }
                          },
                          "growth": {
                            "stringVal": {
                              "value": "24.1"
                            }
                          },
                          "img_desc": {
                            "stringVal": {
                              "value": "ethereal ghost nft character"
                            }
                          }
                        },
                        "editorId": "collectioncard3"
                      }
                    ],
                    "editorId": "row18"
                  }
                ],
                "editorId": "column19"
              },
              {
                "type": "column",
                "properties": {
                  "spacing": {
                    "stringVal": {
                      "value": "md"
                    }
                  },
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 24,
                      "bottom": 40,
                      "left": 24
                    }
                  },
                  "cross_align": {
                    "align": {
                      "named": "stretch"
                    }
                  }
                },
                "children": [
                  {
                    "type": "text",
                    "properties": {
                      "content": {
                        "stringVal": {
                          "value": "Why MintyGen?"
                        }
                      },
                      "style": {
                        "textStyle": {
                          "styleName": "title_large"
                        }
                      },
                      "font_weight": {
                        "numberVal": {
                          "value": 800
                        }
                      },
                      "color": {
                        "color": {
                          "color": "primary_text"
                        }
                      },
                      "margin": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 0,
                          "bottom": 0,
                          "left": 0,
                          "bottomToken": "md"
                        }
                      }
                    },
                    "editorId": "text36"
                  },
                  {
                    "type": "@feature_badge",
                    "properties": {
                      "icon": {
                        "stringVal": {
                          "value": "layers_rounded"
                        }
                      },
                      "title": {
                        "stringVal": {
                          "value": "Unlimited Layers"
                        }
                      },
                      "desc": {
                        "stringVal": {
                          "value": "Mix & match thousands of traits"
                        }
                      }
                    },
                    "editorId": "featurebadge1"
                  },
                  {
                    "type": "@feature_badge",
                    "properties": {
                      "icon": {
                        "stringVal": {
                          "value": "diamond_rounded"
                        }
                      },
                      "title": {
                        "stringVal": {
                          "value": "Rarity Engine"
                        }
                      },
                      "desc": {
                        "stringVal": {
                          "value": "Automated rarity score calculation"
                        }
                      }
                    },
                    "editorId": "featurebadge2"
                  },
                  {
                    "type": "@feature_badge",
                    "properties": {
                      "icon": {
                        "stringVal": {
                          "value": "flash_on_rounded"
                        }
                      },
                      "title": {
                        "stringVal": {
                          "value": "Instant Mint"
                        }
                      },
                      "desc": {
                        "stringVal": {
                          "value": "Deploy to blockchain in one tap"
                        }
                      }
                    },
                    "editorId": "featurebadge3"
                  }
                ],
                "editorId": "column20"
              },
              {
                "type": "container",
                "properties": {
                  "margin": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 24,
                      "bottom": 40,
                      "left": 24
                    }
                  },
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "token": "xl"
                    }
                  },
                  "radius": {
                    "radius": {
                      "topLeft": 32,
                      "topRight": 32,
                      "bottomLeft": 32,
                      "bottomRight": 32
                    }
                  },
                  "bg": {
                    "color": {
                      "color": "surface"
                    }
                  },
                  "border": {
                    "border": {
                      "width": 1,
                      "color": "divider"
                    }
                  }
                },
                "children": [
                  {
                    "type": "row",
                    "properties": {
                      "align": {
                        "align": {
                          "named": "space_around"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "column",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "xs"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "1.2M+"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "title_large"
                                }
                              },
                              "font_weight": {
                                "numberVal": {
                                  "value": 900
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "primary"
                                }
                              }
                            },
                            "editorId": "text37"
                          },
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "Generated"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "label_small"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "secondary_text"
                                }
                              }
                            },
                            "editorId": "text38"
                          }
                        ],
                        "editorId": "column21"
                      },
                      {
                        "type": "container",
                        "properties": {
                          "width": {
                            "px": {
                              "value": 1,
                              "isInfinity": false
                            }
                          },
                          "height": {
                            "px": {
                              "value": 40,
                              "isInfinity": false
                            }
                          },
                          "bg": {
                            "color": {
                              "color": "divider"
                            }
                          }
                        },
                        "editorId": "container34"
                      },
                      {
                        "type": "column",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "xs"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "450K"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "title_large"
                                }
                              },
                              "font_weight": {
                                "numberVal": {
                                  "value": 900
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "primary"
                                }
                              }
                            },
                            "editorId": "text39"
                          },
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "Minted"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "label_small"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "secondary_text"
                                }
                              }
                            },
                            "editorId": "text40"
                          }
                        ],
                        "editorId": "column22"
                      },
                      {
                        "type": "container",
                        "properties": {
                          "width": {
                            "px": {
                              "value": 1,
                              "isInfinity": false
                            }
                          },
                          "height": {
                            "px": {
                              "value": 40,
                              "isInfinity": false
                            }
                          },
                          "bg": {
                            "color": {
                              "color": "divider"
                            }
                          }
                        },
                        "editorId": "container35"
                      },
                      {
                        "type": "column",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "xs"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "98%"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "title_large"
                                }
                              },
                              "font_weight": {
                                "numberVal": {
                                  "value": 900
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "primary"
                                }
                              }
                            },
                            "editorId": "text41"
                          },
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "Success"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "label_small"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "secondary_text"
                                }
                              }
                            },
                            "editorId": "text42"
                          }
                        ],
                        "editorId": "column23"
                      }
                    ],
                    "editorId": "row19"
                  }
                ],
                "editorId": "container33"
              },
              {
                "type": "@landing_page",
                "editorId": "landingpage1"
              }
            ],
            "editorId": "column16"
          },
          {
            "type": "container",
            "properties": {
              "height": {
                "px": {
                  "value": 100,
                  "isInfinity": false
                }
              },
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 24,
                  "bottom": 0,
                  "left": 24
                }
              },
              "align_y": {
                "numberVal": {
                  "value": -1
                }
              }
            },
            "children": [
              {
                "type": "row",
                "properties": {
                  "align": {
                    "align": {
                      "named": "space_between"
                    }
                  }
                },
                "children": [
                  {
                    "type": "row",
                    "properties": {
                      "spacing": {
                        "stringVal": {
                          "value": "sm"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "container",
                        "properties": {
                          "width": {
                            "px": {
                              "value": 40,
                              "isInfinity": false
                            }
                          },
                          "height": {
                            "px": {
                              "value": 40,
                              "isInfinity": false
                            }
                          },
                          "bg": {
                            "color": {
                              "color": "primary"
                            }
                          },
                          "radius": {
                            "radius": {
                              "topLeft": 12,
                              "topRight": 12,
                              "bottomLeft": 12,
                              "bottomRight": 12
                            }
                          },
                          "align_child": {
                            "align": {
                              "named": "center"
                            }
                          },
                          "shadow": {
                            "shadow": {
                              "color": "primary/40",
                              "dx": 0,
                              "dy": 4,
                              "blur": 12,
                              "spread": 0
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "icon",
                            "properties": {
                              "name": {
                                "icon": {
                                  "name": "token_rounded"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "on_primary"
                                }
                              },
                              "size": {
                                "numberVal": {
                                  "value": 24
                                }
                              }
                            },
                            "editorId": "icon11"
                          }
                        ],
                        "editorId": "container37"
                      },
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "MintyGen"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "title_large"
                            }
                          },
                          "font_weight": {
                            "numberVal": {
                              "value": 900
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          }
                        },
                        "editorId": "text43"
                      }
                    ],
                    "editorId": "row21"
                  },
                  {
                    "type": "container",
                    "properties": {
                      "width": {
                        "px": {
                          "value": 48,
                          "isInfinity": false
                        }
                      },
                      "height": {
                        "px": {
                          "value": 48,
                          "isInfinity": false
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 0,
                          "topRight": 0,
                          "bottomLeft": 0,
                          "bottomRight": 0,
                          "token": "full"
                        }
                      },
                      "bg": {
                        "color": {
                          "color": "surface",
                          "opacityPercent": 80
                        }
                      },
                      "backdrop_blur": {
                        "numberVal": {
                          "value": 10
                        }
                      },
                      "align_child": {
                        "align": {
                          "named": "center"
                        }
                      },
                      "border": {
                        "border": {
                          "width": 1,
                          "color": "divider"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "icon",
                        "properties": {
                          "name": {
                            "icon": {
                              "name": "account_balance_wallet_rounded"
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          },
                          "size": {
                            "numberVal": {
                              "value": 22
                            }
                          }
                        },
                        "editorId": "icon12"
                      }
                    ],
                    "editorId": "container38"
                  }
                ],
                "editorId": "row20"
              }
            ],
            "editorId": "container36"
          }
        ],
        "editorId": "stack2"
      }
    ],
    "editorId": "scaffold1"
  }
}
```

### 2. Connect Wallet

- Frame ID: `frame2`
- Original page prompt: "A selection screen for connecting crypto wallets or signing up"
- Follow-up prompts: _None_

#### DslDocument (JSON)

```json
{
  "root": {
    "type": "scaffold",
    "properties": {
      "bg": {
        "color": {
          "color": "background"
        }
      },
      "safe_area": {
        "boolVal": {
          "value": true
        }
      }
    },
    "children": [
      {
        "type": "stack",
        "children": [
          {
            "type": "shader_fill",
            "properties": {
              "preset": {
                "stringVal": {
                  "value": "neonDusk"
                }
              },
              "gradient_angle": {
                "numberVal": {
                  "value": 180
                }
              },
              "color0": {
                "color": {
                  "color": "background"
                }
              },
              "color1": {
                "color": {
                  "color": "background"
                }
              },
              "color2": {
                "color": {
                  "color": "primary",
                  "opacityPercent": 20
                }
              },
              "color3": {
                "stringVal": {
                  "value": "background"
                }
              },
              "color4": {
                "stringVal": {
                  "value": "accent/10"
                }
              },
              "color5": {
                "stringVal": {
                  "value": "background"
                }
              },
              "color6": {
                "stringVal": {
                  "value": "background"
                }
              }
            },
            "editorId": "shaderfill2"
          },
          {
            "type": "column",
            "properties": {
              "scroll": {
                "boolVal": {
                  "value": true
                }
              },
              "cross_align": {
                "align": {
                  "named": "stretch"
                }
              },
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 40,
                  "left": 0
                }
              }
            },
            "children": [
              {
                "type": "container",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "topToken": "xl",
                      "rightToken": "lg",
                      "bottomToken": "xl",
                      "leftToken": "lg"
                    }
                  },
                  "align_child": {
                    "align": {
                      "named": "center"
                    }
                  }
                },
                "children": [
                  {
                    "type": "column",
                    "properties": {
                      "spacing": {
                        "stringVal": {
                          "value": "lg"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "container",
                        "properties": {
                          "width": {
                            "px": {
                              "value": 100,
                              "isInfinity": false
                            }
                          },
                          "height": {
                            "px": {
                              "value": 100,
                              "isInfinity": false
                            }
                          },
                          "radius": {
                            "radius": {
                              "topLeft": 32,
                              "topRight": 32,
                              "bottomLeft": 32,
                              "bottomRight": 32
                            }
                          },
                          "bg": {
                            "color": {
                              "color": "surface"
                            }
                          },
                          "shadow": {
                            "stringVal": {
                              "value": "md"
                            }
                          },
                          "align_child": {
                            "align": {
                              "named": "center"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "lottie",
                            "properties": {
                              "source_desc": {
                                "imageSource": {
                                  "type": "IMAGE_SOURCE_TYPE_URL",
                                  "value": "https://dimg.dreamflow.cloud/v1/image/abstract+geometric+pulsing+diamond"
                                }
                              },
                              "width": {
                                "px": {
                                  "value": 80,
                                  "isInfinity": false
                                }
                              },
                              "height": {
                                "px": {
                                  "value": 80,
                                  "isInfinity": false
                                }
                              }
                            },
                            "editorId": "lottie1"
                          }
                        ],
                        "editorId": "container40"
                      },
                      {
                        "type": "column",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "sm"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "Connect Wallet"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "headline_medium"
                                }
                              },
                              "font_weight": {
                                "numberVal": {
                                  "value": 900
                                }
                              },
                              "text_align": {
                                "align": {
                                  "named": "center"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "primary_text"
                                }
                              }
                            },
                            "editorId": "text44"
                          },
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "Choose your preferred wallet to start minting unique characters on MintyGen"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "body_medium"
                                }
                              },
                              "text_align": {
                                "align": {
                                  "named": "center"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "secondary_text"
                                }
                              },
                              "max_lines": {
                                "numberVal": {
                                  "value": 2
                                }
                              }
                            },
                            "editorId": "text45"
                          }
                        ],
                        "editorId": "column26"
                      }
                    ],
                    "editorId": "column25"
                  }
                ],
                "editorId": "container39"
              },
              {
                "type": "column",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "rightToken": "lg",
                      "leftToken": "lg"
                    }
                  },
                  "cross_align": {
                    "align": {
                      "named": "stretch"
                    }
                  }
                },
                "children": [
                  {
                    "type": "@wallet_card",
                    "properties": {
                      "name": {
                        "stringVal": {
                          "value": "MetaMask"
                        }
                      },
                      "icon_slug": {
                        "stringVal": {
                          "value": "metamask"
                        }
                      },
                      "description": {
                        "stringVal": {
                          "value": "The world's most popular crypto wallet"
                        }
                      },
                      "selected": {
                        "boolVal": {
                          "value": true
                        }
                      }
                    },
                    "editorId": "walletcard1"
                  },
                  {
                    "type": "@wallet_card",
                    "properties": {
                      "name": {
                        "stringVal": {
                          "value": "Coinbase Wallet"
                        }
                      },
                      "icon_slug": {
                        "stringVal": {
                          "value": "coinbase"
                        }
                      },
                      "description": {
                        "stringVal": {
                          "value": "The easiest way to store your NFTs"
                        }
                      },
                      "selected": {
                        "boolVal": {
                          "value": false
                        }
                      }
                    },
                    "editorId": "walletcard2"
                  },
                  {
                    "type": "@wallet_card",
                    "properties": {
                      "name": {
                        "stringVal": {
                          "value": "WalletConnect"
                        }
                      },
                      "icon_slug": {
                        "stringVal": {
                          "value": "walletconnect"
                        }
                      },
                      "description": {
                        "stringVal": {
                          "value": "Scan with Rainbow, Trust, and more"
                        }
                      },
                      "selected": {
                        "boolVal": {
                          "value": false
                        }
                      }
                    },
                    "editorId": "walletcard3"
                  },
                  {
                    "type": "@wallet_card",
                    "properties": {
                      "name": {
                        "stringVal": {
                          "value": "Phantom"
                        }
                      },
                      "icon_slug": {
                        "stringVal": {
                          "value": "phantom"
                        }
                      },
                      "description": {
                        "stringVal": {
                          "value": "Optimized for Solana & Ethereum"
                        }
                      },
                      "selected": {
                        "boolVal": {
                          "value": false
                        }
                      }
                    },
                    "editorId": "walletcard4"
                  }
                ],
                "editorId": "column27"
              },
              {
                "type": "column",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "token": "lg"
                    }
                  },
                  "spacing": {
                    "stringVal": {
                      "value": "md"
                    }
                  },
                  "cross_align": {
                    "align": {
                      "named": "center"
                    }
                  }
                },
                "children": [
                  {
                    "type": "row",
                    "properties": {
                      "spacing": {
                        "stringVal": {
                          "value": "md"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "expanded",
                        "children": [
                          {
                            "type": "divider",
                            "properties": {
                              "color": {
                                "color": {
                                  "color": "divider"
                                }
                              }
                            },
                            "editorId": "divider2"
                          }
                        ],
                        "editorId": "expanded9"
                      },
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "OR SIGN UP WITH"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "label_small"
                            }
                          },
                          "color": {
                            "color": {
                              "color": "on_primary"
                            }
                          }
                        },
                        "editorId": "text46"
                      },
                      {
                        "type": "expanded",
                        "children": [
                          {
                            "type": "divider",
                            "properties": {
                              "color": {
                                "color": {
                                  "color": "divider"
                                }
                              }
                            },
                            "editorId": "divider3"
                          }
                        ],
                        "editorId": "expanded10"
                      }
                    ],
                    "editorId": "row22"
                  },
                  {
                    "type": "row",
                    "properties": {
                      "spacing": {
                        "stringVal": {
                          "value": "lg"
                        }
                      },
                      "align": {
                        "align": {
                          "named": "center"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "iconbutton",
                        "properties": {
                          "name": {
                            "icon": {
                              "name": "mail_rounded"
                            }
                          },
                          "bg": {
                            "color": {
                              "color": "surface"
                            }
                          },
                          "radius": {
                            "radius": {
                              "topLeft": 0,
                              "topRight": 0,
                              "bottomLeft": 0,
                              "bottomRight": 0,
                              "token": "full"
                            }
                          },
                          "size": {
                            "numberVal": {
                              "value": 28
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          },
                          "border": {
                            "border": {
                              "width": 1,
                              "color": "divider"
                            }
                          }
                        },
                        "editorId": "iconbutton1"
                      },
                      {
                        "type": "iconbutton",
                        "properties": {
                          "name": {
                            "icon": {
                              "name": "google"
                            }
                          },
                          "bg": {
                            "color": {
                              "color": "surface"
                            }
                          },
                          "radius": {
                            "radius": {
                              "topLeft": 0,
                              "topRight": 0,
                              "bottomLeft": 0,
                              "bottomRight": 0,
                              "token": "full"
                            }
                          },
                          "size": {
                            "numberVal": {
                              "value": 28
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          },
                          "border": {
                            "border": {
                              "width": 1,
                              "color": "divider"
                            }
                          }
                        },
                        "editorId": "iconbutton2"
                      },
                      {
                        "type": "iconbutton",
                        "properties": {
                          "name": {
                            "icon": {
                              "name": "apple"
                            }
                          },
                          "bg": {
                            "color": {
                              "color": "surface"
                            }
                          },
                          "radius": {
                            "radius": {
                              "topLeft": 0,
                              "topRight": 0,
                              "bottomLeft": 0,
                              "bottomRight": 0,
                              "token": "full"
                            }
                          },
                          "size": {
                            "numberVal": {
                              "value": 28
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          },
                          "border": {
                            "border": {
                              "width": 1,
                              "color": "divider"
                            }
                          }
                        },
                        "editorId": "iconbutton3"
                      }
                    ],
                    "editorId": "row23"
                  }
                ],
                "editorId": "column28"
              },
              {
                "type": "container",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "token": "lg"
                    }
                  },
                  "align_child": {
                    "align": {
                      "named": "center"
                    }
                  }
                },
                "children": [
                  {
                    "type": "text",
                    "properties": {
                      "content": {
                        "stringVal": {
                          "value": "By connecting, you agree to our Terms of Service and Privacy Policy"
                        }
                      },
                      "style": {
                        "textStyle": {
                          "styleName": "label_small"
                        }
                      },
                      "color": {
                        "color": {
                          "color": "secondary_text"
                        }
                      },
                      "text_align": {
                        "align": {
                          "named": "center"
                        }
                      }
                    },
                    "editorId": "text47"
                  }
                ],
                "editorId": "container41"
              }
            ],
            "editorId": "column24"
          },
          {
            "type": "container",
            "properties": {
              "align_y": {
                "numberVal": {
                  "value": 1
                }
              },
              "height": {
                "px": {
                  "value": 100,
                  "isInfinity": false
                }
              },
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 0,
                  "left": 0,
                  "topToken": "md",
                  "rightToken": "lg",
                  "bottomToken": "md",
                  "leftToken": "lg"
                }
              },
              "gradient": {
                "gradient": {
                  "type": "GRADIENT_TYPE_LINEAR",
                  "direction": "to_top",
                  "stops": [
                    {
                      "color": "background"
                    },
                    {
                      "color": "background/0"
                    }
                  ]
                }
              }
            },
            "children": [
              {
                "type": "@std.button",
                "properties": {
                  "content": {
                    "stringVal": {
                      "value": "Continue to Minting"
                    }
                  },
                  "variant": {
                    "stringVal": {
                      "value": "primary"
                    }
                  },
                  "size": {
                    "stringVal": {
                      "value": "large"
                    }
                  },
                  "full_width": {
                    "boolVal": {
                      "value": true
                    }
                  },
                  "icon": {
                    "stringVal": {
                      "value": "arrow_forward_rounded"
                    }
                  }
                },
                "editorId": "stdbutton5"
              }
            ],
            "editorId": "container42"
          }
        ],
        "editorId": "stack4"
      }
    ],
    "editorId": "scaffold2"
  }
}
```

### 3. NFT Generator

- Frame ID: `frame3`
- Original page prompt: "The core creation interface with trait toggles, randomize button, and live character preview"
- Follow-up prompts: _None_

#### DslDocument (JSON)

```json
{
  "root": {
    "type": "scaffold",
    "properties": {
      "bg": {
        "color": {
          "color": "background"
        }
      },
      "safe_area": {
        "boolVal": {
          "value": true
        }
      }
    },
    "children": [
      {
        "type": "column",
        "properties": {
          "cross_align": {
            "align": {
              "named": "stretch"
            }
          }
        },
        "children": [
          {
            "type": "container",
            "properties": {
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 0,
                  "left": 0,
                  "topToken": "md",
                  "rightToken": "lg",
                  "bottomToken": "md",
                  "leftToken": "lg"
                }
              },
              "border": {
                "borderSided": {
                  "side": "bottom",
                  "width": 1,
                  "color": "divider"
                }
              }
            },
            "children": [
              {
                "type": "row",
                "properties": {
                  "align": {
                    "align": {
                      "named": "space_between"
                    }
                  }
                },
                "children": [
                  {
                    "type": "iconbutton",
                    "properties": {
                      "name": {
                        "icon": {
                          "name": "close_rounded"
                        }
                      },
                      "color": {
                        "color": {
                          "color": "primary_text"
                        }
                      }
                    },
                    "editorId": "iconbutton4"
                  },
                  {
                    "type": "text",
                    "properties": {
                      "content": {
                        "stringVal": {
                          "value": "MintyGen Studio"
                        }
                      },
                      "style": {
                        "textStyle": {
                          "styleName": "title_medium"
                        }
                      },
                      "font_weight": {
                        "numberVal": {
                          "value": 800
                        }
                      },
                      "color": {
                        "color": {
                          "color": "primary"
                        }
                      }
                    },
                    "editorId": "text48"
                  },
                  {
                    "type": "iconbutton",
                    "properties": {
                      "name": {
                        "icon": {
                          "name": "history_rounded"
                        }
                      },
                      "color": {
                        "color": {
                          "color": "primary_text"
                        }
                      }
                    },
                    "editorId": "iconbutton5"
                  }
                ],
                "editorId": "row24"
              }
            ],
            "editorId": "container43"
          },
          {
            "type": "expanded",
            "children": [
              {
                "type": "column",
                "properties": {
                  "scroll": {
                    "boolVal": {
                      "value": true
                    }
                  },
                  "spacing": {
                    "stringVal": {
                      "value": "lg"
                    }
                  },
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "bottomToken": "lg"
                    }
                  }
                },
                "children": [
                  {
                    "type": "stack",
                    "properties": {
                      "height": {
                        "px": {
                          "value": 400,
                          "isInfinity": false
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "container",
                        "properties": {
                          "width": {
                            "px": {
                              "value": "Infinity",
                              "isInfinity": true
                            }
                          },
                          "height": {
                            "px": {
                              "value": 400,
                              "isInfinity": false
                            }
                          },
                          "clip": {
                            "boolVal": {
                              "value": true
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "shader_fill",
                            "properties": {
                              "preset": {
                                "stringVal": {
                                  "value": "neonDusk"
                                }
                              },
                              "gradient_angle": {
                                "numberVal": {
                                  "value": 135
                                }
                              },
                              "color0": {
                                "color": {
                                  "color": "primary"
                                }
                              },
                              "color1": {
                                "color": {
                                  "color": "background"
                                }
                              },
                              "color2": {
                                "color": {
                                  "color": "accent"
                                }
                              },
                              "color3": {
                                "stringVal": {
                                  "value": "background"
                                }
                              },
                              "color4": {
                                "stringVal": {
                                  "value": "background"
                                }
                              },
                              "color5": {
                                "stringVal": {
                                  "value": "background"
                                }
                              },
                              "color6": {
                                "stringVal": {
                                  "value": "background"
                                }
                              }
                            },
                            "editorId": "shaderfill3"
                          }
                        ],
                        "editorId": "container44"
                      },
                      {
                        "type": "container",
                        "properties": {
                          "align": {
                            "align": {
                              "named": "center"
                            }
                          },
                          "padding": {
                            "edgeInsets": {
                              "top": 0,
                              "right": 0,
                              "bottom": 0,
                              "left": 0,
                              "token": "xl"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "shader_wrap",
                            "properties": {
                              "preset": {
                                "stringVal": {
                                  "value": "defaultRipple"
                                }
                              },
                              "frequency": {
                                "numberVal": {
                                  "value": 0.8
                                }
                              },
                              "amplitude": {
                                "numberVal": {
                                  "value": 0.2
                                }
                              },
                              "speed": {
                                "numberVal": {
                                  "value": 0.5
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "container",
                                "properties": {
                                  "radius": {
                                    "radius": {
                                      "topLeft": 32,
                                      "topRight": 32,
                                      "bottomLeft": 32,
                                      "bottomRight": 32
                                    }
                                  },
                                  "clip": {
                                    "boolVal": {
                                      "value": true
                                    }
                                  },
                                  "shadow": {
                                    "shadow": {
                                      "color": "primary/30",
                                      "dx": 0,
                                      "dy": 12,
                                      "blur": 24,
                                      "spread": 0
                                    }
                                  },
                                  "bg": {
                                    "color": {
                                      "color": "surface"
                                    }
                                  }
                                },
                                "children": [
                                  {
                                    "type": "image",
                                    "properties": {
                                      "source_desc": {
                                        "imageSource": {
                                          "type": "IMAGE_SOURCE_TYPE_URL",
                                          "value": "https://dimg.dreamflow.cloud/v1/image/cool+3d+nft+character+avatar+with+neon+accessories+and+futuristic+glasses"
                                        }
                                      },
                                      "fit": {
                                        "stringVal": {
                                          "value": "cover"
                                        }
                                      },
                                      "width": {
                                        "px": {
                                          "value": 320,
                                          "isInfinity": false
                                        }
                                      },
                                      "height": {
                                        "px": {
                                          "value": 320,
                                          "isInfinity": false
                                        }
                                      }
                                    },
                                    "editorId": "image4"
                                  }
                                ],
                                "editorId": "container46"
                              }
                            ],
                            "editorId": "shaderwrap2"
                          }
                        ],
                        "editorId": "container45"
                      },
                      {
                        "type": "container",
                        "properties": {
                          "align": {
                            "align": {
                              "named": "bottom_center"
                            }
                          },
                          "padding": {
                            "edgeInsets": {
                              "top": 0,
                              "right": 0,
                              "bottom": 0,
                              "left": 0,
                              "bottomToken": "lg"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "row",
                            "properties": {
                              "main_size": {
                                "stringVal": {
                                  "value": "min"
                                }
                              },
                              "spacing": {
                                "stringVal": {
                                  "value": "md"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "@std.button",
                                "properties": {
                                  "icon": {
                                    "stringVal": {
                                      "value": "casino_rounded"
                                    }
                                  },
                                  "content": {
                                    "stringVal": {
                                      "value": "Randomize"
                                    }
                                  },
                                  "variant": {
                                    "stringVal": {
                                      "value": "secondary"
                                    }
                                  },
                                  "size": {
                                    "stringVal": {
                                      "value": "medium"
                                    }
                                  }
                                },
                                "editorId": "stdbutton6"
                              },
                              {
                                "type": "@std.button",
                                "properties": {
                                  "icon": {
                                    "stringVal": {
                                      "value": "download_rounded"
                                    }
                                  },
                                  "variant": {
                                    "stringVal": {
                                      "value": "secondary"
                                    }
                                  },
                                  "size": {
                                    "stringVal": {
                                      "value": "medium"
                                    }
                                  }
                                },
                                "editorId": "stdbutton7"
                              }
                            ],
                            "editorId": "row25"
                          }
                        ],
                        "editorId": "container47"
                      }
                    ],
                    "editorId": "stack5"
                  },
                  {
                    "type": "column",
                    "properties": {
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 0,
                          "bottom": 0,
                          "left": 0,
                          "rightToken": "lg",
                          "leftToken": "lg"
                        }
                      },
                      "spacing": {
                        "stringVal": {
                          "value": "lg"
                        }
                      },
                      "cross_align": {
                        "align": {
                          "named": "stretch"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "column",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "md"
                            }
                          },
                          "cross_align": {
                            "align": {
                              "named": "start"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "Base Traits"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "title_medium"
                                }
                              },
                              "font_weight": {
                                "numberVal": {
                                  "value": 700
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "primary_text"
                                }
                              }
                            },
                            "editorId": "text49"
                          },
                          {
                            "type": "row",
                            "properties": {
                              "scroll": {
                                "boolVal": {
                                  "value": true
                                }
                              },
                              "spacing": {
                                "stringVal": {
                                  "value": "md"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "@trait_item",
                                "properties": {
                                  "label": {
                                    "stringVal": {
                                      "value": "Head"
                                    }
                                  },
                                  "icon": {
                                    "stringVal": {
                                      "value": "face_rounded"
                                    }
                                  },
                                  "selected": {
                                    "boolVal": {
                                      "value": true
                                    }
                                  }
                                },
                                "editorId": "traititem1"
                              },
                              {
                                "type": "@trait_item",
                                "properties": {
                                  "label": {
                                    "stringVal": {
                                      "value": "Eyes"
                                    }
                                  },
                                  "icon": {
                                    "stringVal": {
                                      "value": "visibility_rounded"
                                    }
                                  },
                                  "selected": {
                                    "boolVal": {
                                      "value": false
                                    }
                                  }
                                },
                                "editorId": "traititem2"
                              },
                              {
                                "type": "@trait_item",
                                "properties": {
                                  "label": {
                                    "stringVal": {
                                      "value": "Mouth"
                                    }
                                  },
                                  "icon": {
                                    "stringVal": {
                                      "value": "mood_rounded"
                                    }
                                  },
                                  "selected": {
                                    "boolVal": {
                                      "value": false
                                    }
                                  }
                                },
                                "editorId": "traititem3"
                              },
                              {
                                "type": "@trait_item",
                                "properties": {
                                  "label": {
                                    "stringVal": {
                                      "value": "Skin"
                                    }
                                  },
                                  "icon": {
                                    "stringVal": {
                                      "value": "palette_rounded"
                                    }
                                  },
                                  "selected": {
                                    "boolVal": {
                                      "value": false
                                    }
                                  }
                                },
                                "editorId": "traititem4"
                              },
                              {
                                "type": "@trait_item",
                                "properties": {
                                  "label": {
                                    "stringVal": {
                                      "value": "Body"
                                    }
                                  },
                                  "icon": {
                                    "stringVal": {
                                      "value": "checkroom_rounded"
                                    }
                                  },
                                  "selected": {
                                    "boolVal": {
                                      "value": false
                                    }
                                  }
                                },
                                "editorId": "traititem5"
                              }
                            ],
                            "editorId": "row26"
                          }
                        ],
                        "editorId": "column32"
                      },
                      {
                        "type": "container",
                        "properties": {
                          "bg": {
                            "color": {
                              "color": "surface"
                            }
                          },
                          "radius": {
                            "radius": {
                              "topLeft": 0,
                              "topRight": 0,
                              "bottomLeft": 0,
                              "bottomRight": 0,
                              "token": "xl"
                            }
                          },
                          "padding": {
                            "edgeInsets": {
                              "top": 0,
                              "right": 0,
                              "bottom": 0,
                              "left": 0,
                              "token": "lg"
                            }
                          },
                          "border": {
                            "border": {
                              "width": 1,
                              "color": "divider"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "column",
                            "properties": {
                              "spacing": {
                                "stringVal": {
                                  "value": "md"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "@layer_toggle",
                                "properties": {
                                  "icon": {
                                    "stringVal": {
                                      "value": "auto_awesome_rounded"
                                    }
                                  },
                                  "title": {
                                    "stringVal": {
                                      "value": "Rare Accessories"
                                    }
                                  },
                                  "subtitle": {
                                    "stringVal": {
                                      "value": "5% chance of legendary items"
                                    }
                                  },
                                  "active": {
                                    "boolVal": {
                                      "value": true
                                    }
                                  }
                                },
                                "editorId": "layertoggle1"
                              },
                              {
                                "type": "divider",
                                "properties": {
                                  "color": {
                                    "color": {
                                      "color": "divider"
                                    }
                                  }
                                },
                                "editorId": "divider4"
                              },
                              {
                                "type": "@layer_toggle",
                                "properties": {
                                  "icon": {
                                    "stringVal": {
                                      "value": "back_hand_rounded"
                                    }
                                  },
                                  "title": {
                                    "stringVal": {
                                      "value": "Hand Held"
                                    }
                                  },
                                  "subtitle": {
                                    "stringVal": {
                                      "value": "Swords, shields, and gadgets"
                                    }
                                  },
                                  "active": {
                                    "boolVal": {
                                      "value": false
                                    }
                                  }
                                },
                                "editorId": "layertoggle2"
                              },
                              {
                                "type": "divider",
                                "properties": {
                                  "color": {
                                    "color": {
                                      "color": "divider"
                                    }
                                  }
                                },
                                "editorId": "divider5"
                              },
                              {
                                "type": "@layer_toggle",
                                "properties": {
                                  "icon": {
                                    "stringVal": {
                                      "value": "animation_rounded"
                                    }
                                  },
                                  "title": {
                                    "stringVal": {
                                      "value": "Animated Aura"
                                    }
                                  },
                                  "subtitle": {
                                    "stringVal": {
                                      "value": "In-app purchase required"
                                    }
                                  },
                                  "active": {
                                    "boolVal": {
                                      "value": true
                                    }
                                  }
                                },
                                "editorId": "layertoggle3"
                              }
                            ],
                            "editorId": "column33"
                          }
                        ],
                        "editorId": "container48"
                      },
                      {
                        "type": "container",
                        "properties": {
                          "bg": {
                            "color": {
                              "color": "primary",
                              "opacityPercent": 5
                            }
                          },
                          "radius": {
                            "radius": {
                              "topLeft": 0,
                              "topRight": 0,
                              "bottomLeft": 0,
                              "bottomRight": 0,
                              "token": "lg"
                            }
                          },
                          "padding": {
                            "edgeInsets": {
                              "top": 0,
                              "right": 0,
                              "bottom": 0,
                              "left": 0,
                              "token": "lg"
                            }
                          },
                          "border": {
                            "border": {
                              "width": 1,
                              "color": "primary/20"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "row",
                            "properties": {
                              "align": {
                                "align": {
                                  "named": "space_between"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "column",
                                "properties": {
                                  "cross_align": {
                                    "align": {
                                      "named": "start"
                                    }
                                  },
                                  "spacing": {
                                    "stringVal": {
                                      "value": "xs"
                                    }
                                  }
                                },
                                "children": [
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "Estimated Rarity"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "label_small"
                                        }
                                      },
                                      "color": {
                                        "color": {
                                          "color": "on_primary"
                                        }
                                      }
                                    },
                                    "editorId": "text50"
                                  },
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "Top 1.2% (Epic)"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "title_medium"
                                        }
                                      },
                                      "font_weight": {
                                        "numberVal": {
                                          "value": 700
                                        }
                                      },
                                      "color": {
                                        "color": {
                                          "color": "primary_text"
                                        }
                                      }
                                    },
                                    "editorId": "text51"
                                  }
                                ],
                                "editorId": "column34"
                              },
                              {
                                "type": "icon",
                                "properties": {
                                  "name": {
                                    "icon": {
                                      "name": "workspace_premium_rounded"
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "accent"
                                    }
                                  },
                                  "size": {
                                    "numberVal": {
                                      "value": 32
                                    }
                                  }
                                },
                                "editorId": "icon13"
                              }
                            ],
                            "editorId": "row27"
                          }
                        ],
                        "editorId": "container49"
                      }
                    ],
                    "editorId": "column31"
                  }
                ],
                "editorId": "column30"
              }
            ],
            "editorId": "expanded11"
          },
          {
            "type": "container",
            "properties": {
              "bg": {
                "color": {
                  "color": "surface"
                }
              },
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 0,
                  "left": 0,
                  "token": "lg"
                }
              },
              "border": {
                "borderSided": {
                  "side": "top",
                  "width": 1,
                  "color": "divider"
                }
              },
              "height": {
                "px": {
                  "value": 100,
                  "isInfinity": false
                }
              },
              "shadow": {
                "stringVal": {
                  "value": "xl"
                }
              }
            },
            "children": [
              {
                "type": "row",
                "properties": {
                  "spacing": {
                    "stringVal": {
                      "value": "lg"
                    }
                  }
                },
                "children": [
                  {
                    "type": "column",
                    "properties": {
                      "cross_align": {
                        "align": {
                          "named": "start"
                        }
                      },
                      "main_size": {
                        "stringVal": {
                          "value": "min"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "0.05 ETH"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "title_large"
                            }
                          },
                          "font_weight": {
                            "numberVal": {
                              "value": 800
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          }
                        },
                        "editorId": "text52"
                      },
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Gas: ~ $4.20"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "label_small"
                            }
                          },
                          "color": {
                            "color": {
                              "color": "secondary_text"
                            }
                          }
                        },
                        "editorId": "text53"
                      }
                    ],
                    "editorId": "column35"
                  },
                  {
                    "type": "expanded",
                    "children": [
                      {
                        "type": "@std.button",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Generate & Mint"
                            }
                          },
                          "icon": {
                            "stringVal": {
                              "value": "rocket_launch_rounded"
                            }
                          },
                          "full_width": {
                            "boolVal": {
                              "value": true
                            }
                          },
                          "size": {
                            "stringVal": {
                              "value": "large"
                            }
                          }
                        },
                        "editorId": "stdbutton8"
                      }
                    ],
                    "editorId": "expanded12"
                  }
                ],
                "editorId": "row28"
              }
            ],
            "editorId": "container50"
          }
        ],
        "editorId": "column29"
      }
    ],
    "editorId": "scaffold3"
  }
}
```

### 4. Premium Features

- Frame ID: `frame4`
- Original page prompt: "In-app purchase store for unlocking legendary traits and high-resolution exports"
- Follow-up prompts: _None_

#### DslDocument (JSON)

```json
{
  "root": {
    "type": "scaffold",
    "properties": {
      "bg": {
        "color": {
          "color": "background"
        }
      },
      "safe_area": {
        "boolVal": {
          "value": true
        }
      }
    },
    "children": [
      {
        "type": "stack",
        "children": [
          {
            "type": "container",
            "properties": {
              "align": {
                "align": {
                  "named": "top_center"
                }
              }
            },
            "children": [
              {
                "type": "shader_fill",
                "properties": {
                  "preset": {
                    "stringVal": {
                      "value": "neonDusk"
                    }
                  },
                  "gradient_angle": {
                    "numberVal": {
                      "value": 180
                    }
                  },
                  "color0": {
                    "color": {
                      "color": "primary",
                      "opacityPercent": 30
                    }
                  },
                  "color1": {
                    "color": {
                      "color": "background"
                    }
                  },
                  "color2": {
                    "color": {
                      "color": "accent",
                      "opacityPercent": 20
                    }
                  },
                  "color3": {
                    "stringVal": {
                      "value": "background"
                    }
                  },
                  "color4": {
                    "stringVal": {
                      "value": "background"
                    }
                  },
                  "color5": {
                    "stringVal": {
                      "value": "background"
                    }
                  },
                  "color6": {
                    "stringVal": {
                      "value": "background"
                    }
                  },
                  "height": {
                    "px": {
                      "value": 400,
                      "isInfinity": false
                    }
                  }
                },
                "editorId": "shaderfill4"
              }
            ],
            "editorId": "container51"
          },
          {
            "type": "column",
            "properties": {
              "scroll": {
                "boolVal": {
                  "value": true
                }
              },
              "cross_align": {
                "align": {
                  "named": "stretch"
                }
              },
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 120,
                  "left": 0
                }
              }
            },
            "children": [
              {
                "type": "container",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "topToken": "xl",
                      "rightToken": "lg",
                      "bottomToken": "xl",
                      "leftToken": "lg"
                    }
                  },
                  "align_child": {
                    "align": {
                      "named": "center"
                    }
                  }
                },
                "children": [
                  {
                    "type": "column",
                    "properties": {
                      "spacing": {
                        "stringVal": {
                          "value": "md"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "container",
                        "properties": {
                          "padding": {
                            "edgeInsets": {
                              "top": 0,
                              "right": 0,
                              "bottom": 0,
                              "left": 0,
                              "topToken": "sm",
                              "rightToken": "md",
                              "bottomToken": "sm",
                              "leftToken": "md"
                            }
                          },
                          "bg": {
                            "color": {
                              "color": "primary",
                              "opacityPercent": 10
                            }
                          },
                          "radius": {
                            "radius": {
                              "topLeft": 0,
                              "topRight": 0,
                              "bottomLeft": 0,
                              "bottomRight": 0,
                              "token": "full"
                            }
                          },
                          "border": {
                            "border": {
                              "width": 1,
                              "color": "primary/30"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "row",
                            "properties": {
                              "main_size": {
                                "stringVal": {
                                  "value": "min"
                                }
                              },
                              "spacing": {
                                "stringVal": {
                                  "value": "xs"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "icon",
                                "properties": {
                                  "name": {
                                    "icon": {
                                      "name": "auto_awesome_rounded"
                                    }
                                  },
                                  "size": {
                                    "numberVal": {
                                      "value": 14
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "on_primary"
                                    }
                                  }
                                },
                                "editorId": "icon14"
                              },
                              {
                                "type": "text",
                                "properties": {
                                  "content": {
                                    "stringVal": {
                                      "value": "PREMIUM ACCESS"
                                    }
                                  },
                                  "style": {
                                    "textStyle": {
                                      "styleName": "label_small"
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "on_primary"
                                    }
                                  },
                                  "font_weight": {
                                    "stringVal": {
                                      "value": "bold"
                                    }
                                  }
                                },
                                "editorId": "text54"
                              }
                            ],
                            "editorId": "row29"
                          }
                        ],
                        "editorId": "container53"
                      },
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Unleash Your\nCreativity"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "headline_medium"
                            }
                          },
                          "text_align": {
                            "align": {
                              "named": "center"
                            }
                          },
                          "font_weight": {
                            "numberVal": {
                              "value": 900
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          }
                        },
                        "editorId": "text55"
                      },
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Unlock legendary traits and professional export tools to make your collection stand out."
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "body_medium"
                            }
                          },
                          "text_align": {
                            "align": {
                              "named": "center"
                            }
                          },
                          "color": {
                            "color": {
                              "color": "secondary_text"
                            }
                          }
                        },
                        "editorId": "text56"
                      }
                    ],
                    "editorId": "column37"
                  }
                ],
                "editorId": "container52"
              },
              {
                "type": "container",
                "properties": {
                  "height": {
                    "px": {
                      "value": 180,
                      "isInfinity": false
                    }
                  },
                  "margin": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "rightToken": "lg",
                      "leftToken": "lg"
                    }
                  },
                  "clip": {
                    "boolVal": {
                      "value": true
                    }
                  },
                  "radius": {
                    "radius": {
                      "topLeft": 32,
                      "topRight": 32,
                      "bottomLeft": 32,
                      "bottomRight": 32
                    }
                  }
                },
                "children": [
                  {
                    "type": "stack",
                    "children": [
                      {
                        "type": "shader_wrap",
                        "properties": {
                          "preset": {
                            "stringVal": {
                              "value": "defaultRipple"
                            }
                          },
                          "frequency": {
                            "numberVal": {
                              "value": 1.2
                            }
                          },
                          "amplitude": {
                            "numberVal": {
                              "value": 0.8
                            }
                          },
                          "speed": {
                            "numberVal": {
                              "value": 0.5
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "image",
                            "properties": {
                              "source_desc": {
                                "imageSource": {
                                  "type": "IMAGE_SOURCE_TYPE_URL",
                                  "value": "https://dimg.dreamflow.cloud/v1/image/holographic+3d+nft+character+with+glowing+crown+and+wings"
                                }
                              },
                              "fit": {
                                "stringVal": {
                                  "value": "cover"
                                }
                              },
                              "width": {
                                "px": {
                                  "value": "Infinity",
                                  "isInfinity": true
                                }
                              }
                            },
                            "editorId": "image5"
                          }
                        ],
                        "editorId": "shaderwrap3"
                      },
                      {
                        "type": "container",
                        "properties": {
                          "gradient": {
                            "gradient": {
                              "type": "GRADIENT_TYPE_LINEAR",
                              "direction": "to_top",
                              "stops": [
                                {
                                  "color": "#000000CC",
                                  "position": 0
                                },
                                {
                                  "color": "transparent",
                                  "position": 100
                                }
                              ]
                            }
                          },
                          "padding": {
                            "edgeInsets": {
                              "top": 0,
                              "right": 0,
                              "bottom": 0,
                              "left": 0,
                              "token": "md"
                            }
                          },
                          "align_y": {
                            "numberVal": {
                              "value": 1
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "row",
                            "properties": {
                              "align": {
                                "align": {
                                  "named": "space_between"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "column",
                                "properties": {
                                  "cross_align": {
                                    "align": {
                                      "named": "start"
                                    }
                                  }
                                },
                                "children": [
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "Legendary Pack"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "title_medium"
                                        }
                                      },
                                      "color": {
                                        "color": {
                                          "color": "on_primary"
                                        }
                                      },
                                      "font_weight": {
                                        "stringVal": {
                                          "value": "bold"
                                        }
                                      }
                                    },
                                    "editorId": "text57"
                                  },
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "Limited Edition Traits"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "label_small"
                                        }
                                      },
                                      "color": {
                                        "color": {
                                          "color": "on_primary",
                                          "opacityPercent": 80
                                        }
                                      }
                                    },
                                    "editorId": "text58"
                                  }
                                ],
                                "editorId": "column38"
                              },
                              {
                                "type": "icon",
                                "properties": {
                                  "name": {
                                    "icon": {
                                      "name": "workspace_premium_rounded"
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "accent"
                                    }
                                  },
                                  "size": {
                                    "numberVal": {
                                      "value": 24
                                    }
                                  }
                                },
                                "editorId": "icon15"
                              }
                            ],
                            "editorId": "row30"
                          }
                        ],
                        "editorId": "container55"
                      }
                    ],
                    "editorId": "stack7"
                  }
                ],
                "editorId": "container54"
              },
              {
                "type": "column",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "token": "lg"
                    }
                  },
                  "spacing": {
                    "stringVal": {
                      "value": "sm"
                    }
                  }
                },
                "children": [
                  {
                    "type": "text",
                    "properties": {
                      "content": {
                        "stringVal": {
                          "value": "Pro Features"
                        }
                      },
                      "style": {
                        "textStyle": {
                          "styleName": "title_small"
                        }
                      },
                      "color": {
                        "color": {
                          "color": "secondary_text"
                        }
                      },
                      "font_weight": {
                        "stringVal": {
                          "value": "bold"
                        }
                      }
                    },
                    "editorId": "text59"
                  },
                  {
                    "type": "container",
                    "properties": {
                      "bg": {
                        "color": {
                          "color": "surface"
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 24,
                          "topRight": 24,
                          "bottomLeft": 24,
                          "bottomRight": 24
                        }
                      },
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 0,
                          "bottom": 0,
                          "left": 0,
                          "token": "lg"
                        }
                      },
                      "border": {
                        "border": {
                          "width": 1,
                          "color": "divider"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "column",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "sm"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "@benefit_item",
                            "properties": {
                              "text": {
                                "stringVal": {
                                  "value": "Unlock 50+ Legendary Trait Layers"
                                }
                              }
                            },
                            "editorId": "benefititem1"
                          },
                          {
                            "type": "@benefit_item",
                            "properties": {
                              "text": {
                                "stringVal": {
                                  "value": "Ultra HD 4K Export (PNG & SVG)"
                                }
                              }
                            },
                            "editorId": "benefititem2"
                          },
                          {
                            "type": "@benefit_item",
                            "properties": {
                              "text": {
                                "stringVal": {
                                  "value": "Bulk Generation up to 10k items"
                                }
                              }
                            },
                            "editorId": "benefititem3"
                          },
                          {
                            "type": "@benefit_item",
                            "properties": {
                              "text": {
                                "stringVal": {
                                  "value": "Commercial License Included"
                                }
                              }
                            },
                            "editorId": "benefititem4"
                          },
                          {
                            "type": "@benefit_item",
                            "properties": {
                              "text": {
                                "stringVal": {
                                  "value": "Priority Minting Queue"
                                }
                              }
                            },
                            "editorId": "benefititem5"
                          }
                        ],
                        "editorId": "column40"
                      }
                    ],
                    "editorId": "container56"
                  }
                ],
                "editorId": "column39"
              },
              {
                "type": "column",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "rightToken": "lg",
                      "leftToken": "lg"
                    }
                  },
                  "spacing": {
                    "stringVal": {
                      "value": "sm"
                    }
                  }
                },
                "children": [
                  {
                    "type": "text",
                    "properties": {
                      "content": {
                        "stringVal": {
                          "value": "Choose Your Upgrade"
                        }
                      },
                      "style": {
                        "textStyle": {
                          "styleName": "title_small"
                        }
                      },
                      "color": {
                        "color": {
                          "color": "secondary_text"
                        }
                      },
                      "font_weight": {
                        "stringVal": {
                          "value": "bold"
                        }
                      }
                    },
                    "editorId": "text60"
                  },
                  {
                    "type": "@premium_pack_card",
                    "properties": {
                      "title": {
                        "stringVal": {
                          "value": "Creator Pro"
                        }
                      },
                      "description": {
                        "stringVal": {
                          "value": "HD Exports & 500 Mint Limit"
                        }
                      },
                      "price": {
                        "stringVal": {
                          "value": "$9.99"
                        }
                      },
                      "icon": {
                        "stringVal": {
                          "value": "architecture_rounded"
                        }
                      },
                      "is_featured": {
                        "boolVal": {
                          "value": false
                        }
                      }
                    },
                    "editorId": "premiumpackcard1"
                  },
                  {
                    "type": "@premium_pack_card",
                    "properties": {
                      "title": {
                        "stringVal": {
                          "value": "Legendary Pass"
                        }
                      },
                      "description": {
                        "stringVal": {
                          "value": "All Traits, Unlimited Exports, 10k Generation"
                        }
                      },
                      "price": {
                        "stringVal": {
                          "value": "$24.99"
                        }
                      },
                      "icon": {
                        "stringVal": {
                          "value": "diamond_rounded"
                        }
                      },
                      "is_featured": {
                        "boolVal": {
                          "value": true
                        }
                      }
                    },
                    "editorId": "premiumpackcard2"
                  },
                  {
                    "type": "@premium_pack_card",
                    "properties": {
                      "title": {
                        "stringVal": {
                          "value": "Trait Booster"
                        }
                      },
                      "description": {
                        "stringVal": {
                          "value": "Random pack of 5 rare traits"
                        }
                      },
                      "price": {
                        "stringVal": {
                          "value": "$2.99"
                        }
                      },
                      "icon": {
                        "stringVal": {
                          "value": "card_giftcard_rounded"
                        }
                      },
                      "is_featured": {
                        "boolVal": {
                          "value": false
                        }
                      }
                    },
                    "editorId": "premiumpackcard3"
                  }
                ],
                "editorId": "column41"
              },
              {
                "type": "container",
                "properties": {
                  "margin": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "token": "lg"
                    }
                  },
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "token": "lg"
                    }
                  },
                  "radius": {
                    "radius": {
                      "topLeft": 24,
                      "topRight": 24,
                      "bottomLeft": 24,
                      "bottomRight": 24
                    }
                  },
                  "bg": {
                    "color": {
                      "color": "surface",
                      "opacityPercent": 50
                    }
                  },
                  "border": {
                    "border": {
                      "width": 1,
                      "color": "divider"
                    }
                  }
                },
                "children": [
                  {
                    "type": "row",
                    "properties": {
                      "spacing": {
                        "stringVal": {
                          "value": "md"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "avatar_stack",
                        "properties": {
                          "source_descs": {
                            "stringVal": {
                              "value": "https://dimg.dreamflow.cloud/v1/image/man, https://dimg.dreamflow.cloud/v1/image/woman, https://dimg.dreamflow.cloud/v1/image/man, https://dimg.dreamflow.cloud/v1/image/woman"
                            }
                          },
                          "size": {
                            "numberVal": {
                              "value": 32
                            }
                          },
                          "overlap": {
                            "numberVal": {
                              "value": 12
                            }
                          }
                        },
                        "editorId": "avatarstack1"
                      },
                      {
                        "type": "expanded",
                        "children": [
                          {
                            "type": "column",
                            "properties": {
                              "cross_align": {
                                "align": {
                                  "named": "start"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "text",
                                "properties": {
                                  "content": {
                                    "stringVal": {
                                      "value": "Joined by 12,000+ creators"
                                    }
                                  },
                                  "style": {
                                    "textStyle": {
                                      "styleName": "label_medium"
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "primary_text"
                                    }
                                  },
                                  "font_weight": {
                                    "stringVal": {
                                      "value": "bold"
                                    }
                                  }
                                },
                                "editorId": "text61"
                              },
                              {
                                "type": "text",
                                "properties": {
                                  "content": {
                                    "stringVal": {
                                      "value": "Rated 4.9/5 by the community"
                                    }
                                  },
                                  "style": {
                                    "textStyle": {
                                      "styleName": "label_small"
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "secondary_text"
                                    }
                                  }
                                },
                                "editorId": "text62"
                              }
                            ],
                            "editorId": "column42"
                          }
                        ],
                        "editorId": "expanded13"
                      }
                    ],
                    "editorId": "row31"
                  }
                ],
                "editorId": "container57"
              }
            ],
            "editorId": "column36"
          },
          {
            "type": "container",
            "properties": {
              "height": {
                "px": {
                  "value": 100,
                  "isInfinity": false
                }
              },
              "align_y": {
                "numberVal": {
                  "value": 1
                }
              },
              "bg": {
                "color": {
                  "color": "background",
                  "opacityPercent": 80
                }
              },
              "backdrop_blur": {
                "numberVal": {
                  "value": 10
                }
              },
              "border": {
                "borderSided": {
                  "side": "top",
                  "width": 1,
                  "color": "divider"
                }
              },
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 0,
                  "left": 0,
                  "topToken": "md",
                  "rightToken": "lg",
                  "bottomToken": "md",
                  "leftToken": "lg"
                }
              }
            },
            "children": [
              {
                "type": "row",
                "properties": {
                  "spacing": {
                    "stringVal": {
                      "value": "lg"
                    }
                  }
                },
                "children": [
                  {
                    "type": "column",
                    "properties": {
                      "cross_align": {
                        "align": {
                          "named": "start"
                        }
                      },
                      "main_size": {
                        "stringVal": {
                          "value": "min"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Total"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "label_small"
                            }
                          },
                          "color": {
                            "color": {
                              "color": "secondary_text"
                            }
                          }
                        },
                        "editorId": "text63"
                      },
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "$24.99"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "title_large"
                            }
                          },
                          "font_weight": {
                            "numberVal": {
                              "value": 900
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          }
                        },
                        "editorId": "text64"
                      }
                    ],
                    "editorId": "column43"
                  },
                  {
                    "type": "expanded",
                    "children": [
                      {
                        "type": "@std.button",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Upgrade Now"
                            }
                          },
                          "variant": {
                            "stringVal": {
                              "value": "primary"
                            }
                          },
                          "size": {
                            "stringVal": {
                              "value": "large"
                            }
                          },
                          "icon": {
                            "stringVal": {
                              "value": "bolt_rounded"
                            }
                          },
                          "full_width": {
                            "boolVal": {
                              "value": true
                            }
                          }
                        },
                        "editorId": "stdbutton9"
                      }
                    ],
                    "editorId": "expanded14"
                  }
                ],
                "editorId": "row32"
              }
            ],
            "editorId": "container58"
          }
        ],
        "editorId": "stack6"
      }
    ],
    "editorId": "scaffold4"
  }
}
```

### 5. Minting Dashboard

- Frame ID: `frame5`
- Original page prompt: "A screen to configure collection name, supply, and deploy to the blockchain"
- Follow-up prompts: _None_

#### DslDocument (JSON)

```json
{
  "root": {
    "type": "scaffold",
    "properties": {
      "bg": {
        "color": {
          "color": "background"
        }
      }
    },
    "children": [
      {
        "type": "stack",
        "children": [
          {
            "type": "column",
            "properties": {
              "scroll": {
                "boolVal": {
                  "value": true
                }
              },
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 120,
                  "left": 0
                }
              },
              "cross_align": {
                "align": {
                  "named": "stretch"
                }
              }
            },
            "children": [
              {
                "type": "container",
                "properties": {
                  "height": {
                    "px": {
                      "value": 220,
                      "isInfinity": false
                    }
                  },
                  "clip": {
                    "boolVal": {
                      "value": true
                    }
                  }
                },
                "children": [
                  {
                    "type": "stack",
                    "children": [
                      {
                        "type": "shader_fill",
                        "properties": {
                          "preset": {
                            "stringVal": {
                              "value": "neonDusk"
                            }
                          },
                          "gradient_angle": {
                            "numberVal": {
                              "value": 135
                            }
                          },
                          "color0": {
                            "color": {
                              "color": "primary"
                            }
                          },
                          "color1": {
                            "color": {
                              "color": "surface"
                            }
                          },
                          "color2": {
                            "color": {
                              "color": "accent"
                            }
                          },
                          "color3": {
                            "stringVal": {
                              "value": "background"
                            }
                          },
                          "color4": {
                            "stringVal": {
                              "value": "background"
                            }
                          },
                          "color5": {
                            "stringVal": {
                              "value": "background"
                            }
                          },
                          "color6": {
                            "stringVal": {
                              "value": "background"
                            }
                          }
                        },
                        "editorId": "shaderfill5"
                      },
                      {
                        "type": "container",
                        "properties": {
                          "padding": {
                            "edgeInsets": {
                              "top": 0,
                              "right": 0,
                              "bottom": 0,
                              "left": 0,
                              "topToken": "xl",
                              "rightToken": "lg",
                              "bottomToken": "xl",
                              "leftToken": "lg"
                            }
                          },
                          "align_y": {
                            "numberVal": {
                              "value": 1
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "column",
                            "properties": {
                              "cross_align": {
                                "align": {
                                  "named": "start"
                                }
                              },
                              "spacing": {
                                "stringVal": {
                                  "value": "sm"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "text",
                                "properties": {
                                  "content": {
                                    "stringVal": {
                                      "value": "Deploy Collection"
                                    }
                                  },
                                  "style": {
                                    "textStyle": {
                                      "styleName": "headline_medium"
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "primary_text"
                                    }
                                  },
                                  "font_weight": {
                                    "numberVal": {
                                      "value": 900
                                    }
                                  }
                                },
                                "editorId": "text65"
                              },
                              {
                                "type": "text",
                                "properties": {
                                  "content": {
                                    "stringVal": {
                                      "value": "Set your parameters and launch to the chain"
                                    }
                                  },
                                  "style": {
                                    "textStyle": {
                                      "styleName": "body_medium"
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "secondary_text"
                                    }
                                  }
                                },
                                "editorId": "text66"
                              }
                            ],
                            "editorId": "column45"
                          }
                        ],
                        "editorId": "container60"
                      }
                    ],
                    "editorId": "stack9"
                  }
                ],
                "editorId": "container59"
              },
              {
                "type": "column",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "token": "lg"
                    }
                  },
                  "spacing": {
                    "stringVal": {
                      "value": "xl"
                    }
                  },
                  "cross_align": {
                    "align": {
                      "named": "stretch"
                    }
                  }
                },
                "children": [
                  {
                    "type": "container",
                    "properties": {
                      "bg": {
                        "color": {
                          "color": "surface"
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 24,
                          "topRight": 24,
                          "bottomLeft": 24,
                          "bottomRight": 24
                        }
                      },
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 0,
                          "bottom": 0,
                          "left": 0,
                          "token": "lg"
                        }
                      },
                      "shadow": {
                        "stringVal": {
                          "value": "xl"
                        }
                      },
                      "border": {
                        "border": {
                          "width": 1,
                          "color": "divider"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "row",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "md"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "container",
                            "properties": {
                              "width": {
                                "px": {
                                  "value": 80,
                                  "isInfinity": false
                                }
                              },
                              "height": {
                                "px": {
                                  "value": 80,
                                  "isInfinity": false
                                }
                              },
                              "radius": {
                                "radius": {
                                  "topLeft": 0,
                                  "topRight": 0,
                                  "bottomLeft": 0,
                                  "bottomRight": 0,
                                  "token": "lg"
                                }
                              },
                              "clip": {
                                "boolVal": {
                                  "value": true
                                }
                              },
                              "bg": {
                                "color": {
                                  "color": "background"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "image",
                                "properties": {
                                  "source_desc": {
                                    "imageSource": {
                                      "type": "IMAGE_SOURCE_TYPE_URL",
                                      "value": "https://dimg.dreamflow.cloud/v1/image/colorful+3D+character+nft+avatar"
                                    }
                                  },
                                  "fit": {
                                    "stringVal": {
                                      "value": "cover"
                                    }
                                  }
                                },
                                "editorId": "image6"
                              }
                            ],
                            "editorId": "container62"
                          },
                          {
                            "type": "expanded",
                            "children": [
                              {
                                "type": "column",
                                "properties": {
                                  "cross_align": {
                                    "align": {
                                      "named": "start"
                                    }
                                  },
                                  "spacing": {
                                    "stringVal": {
                                      "value": "xs"
                                    }
                                  }
                                },
                                "children": [
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "Collection Preview"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "label_small"
                                        }
                                      },
                                      "color": {
                                        "color": {
                                          "color": "primary"
                                        }
                                      }
                                    },
                                    "editorId": "text67"
                                  },
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "MintyGen Genesis"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "title_large"
                                        }
                                      },
                                      "font_weight": {
                                        "numberVal": {
                                          "value": 700
                                        }
                                      },
                                      "color": {
                                        "color": {
                                          "color": "primary_text"
                                        }
                                      }
                                    },
                                    "editorId": "text68"
                                  },
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "10,000 Unique Assets"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "body_small"
                                        }
                                      },
                                      "color": {
                                        "color": {
                                          "color": "secondary_text"
                                        }
                                      }
                                    },
                                    "editorId": "text69"
                                  }
                                ],
                                "editorId": "column47"
                              }
                            ],
                            "editorId": "expanded15"
                          }
                        ],
                        "editorId": "row33"
                      }
                    ],
                    "editorId": "container61"
                  },
                  {
                    "type": "column",
                    "properties": {
                      "spacing": {
                        "stringVal": {
                          "value": "md"
                        }
                      },
                      "cross_align": {
                        "align": {
                          "named": "stretch"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "General Info"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "title_medium"
                            }
                          },
                          "font_weight": {
                            "numberVal": {
                              "value": 700
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          }
                        },
                        "editorId": "text70"
                      },
                      {
                        "type": "@std.textfield",
                        "properties": {
                          "label": {
                            "stringVal": {
                              "value": "Collection Name"
                            }
                          },
                          "hint": {
                            "stringVal": {
                              "value": "e.g. Bored Apes"
                            }
                          },
                          "leading_icon": {
                            "stringVal": {
                              "value": "label_rounded"
                            }
                          }
                        },
                        "editorId": "stdtextfield1"
                      },
                      {
                        "type": "@std.textfield",
                        "properties": {
                          "label": {
                            "stringVal": {
                              "value": "Symbol"
                            }
                          },
                          "hint": {
                            "stringVal": {
                              "value": "e.g. BAYC"
                            }
                          },
                          "leading_icon": {
                            "stringVal": {
                              "value": "short_text_rounded"
                            }
                          }
                        },
                        "editorId": "stdtextfield2"
                      }
                    ],
                    "editorId": "column48"
                  },
                  {
                    "type": "column",
                    "properties": {
                      "spacing": {
                        "stringVal": {
                          "value": "md"
                        }
                      },
                      "cross_align": {
                        "align": {
                          "named": "stretch"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Select Network"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "title_medium"
                            }
                          },
                          "font_weight": {
                            "numberVal": {
                              "value": 700
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          }
                        },
                        "editorId": "text71"
                      },
                      {
                        "type": "row",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "sm"
                            }
                          },
                          "scroll": {
                            "boolVal": {
                              "value": true
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "@network_pill",
                            "properties": {
                              "name": {
                                "stringVal": {
                                  "value": "Ethereum"
                                }
                              },
                              "icon": {
                                "stringVal": {
                                  "value": "ethereum"
                                }
                              },
                              "selected": {
                                "boolVal": {
                                  "value": true
                                }
                              }
                            },
                            "editorId": "networkpill1"
                          },
                          {
                            "type": "@network_pill",
                            "properties": {
                              "name": {
                                "stringVal": {
                                  "value": "Polygon"
                                }
                              },
                              "icon": {
                                "stringVal": {
                                  "value": "polygon"
                                }
                              },
                              "selected": {
                                "boolVal": {
                                  "value": false
                                }
                              }
                            },
                            "editorId": "networkpill2"
                          },
                          {
                            "type": "@network_pill",
                            "properties": {
                              "name": {
                                "stringVal": {
                                  "value": "Solana"
                                }
                              },
                              "icon": {
                                "stringVal": {
                                  "value": "solana"
                                }
                              },
                              "selected": {
                                "boolVal": {
                                  "value": false
                                }
                              }
                            },
                            "editorId": "networkpill3"
                          }
                        ],
                        "editorId": "row34"
                      }
                    ],
                    "editorId": "column49"
                  },
                  {
                    "type": "column",
                    "properties": {
                      "spacing": {
                        "stringVal": {
                          "value": "md"
                        }
                      },
                      "cross_align": {
                        "align": {
                          "named": "stretch"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Supply & Pricing"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "title_medium"
                            }
                          },
                          "font_weight": {
                            "numberVal": {
                              "value": 700
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          }
                        },
                        "editorId": "text72"
                      },
                      {
                        "type": "row",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "md"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "@trait_stat",
                            "properties": {
                              "label": {
                                "stringVal": {
                                  "value": "Total Supply"
                                }
                              },
                              "value": {
                                "stringVal": {
                                  "value": "10,000"
                                }
                              }
                            },
                            "editorId": "traitstat1"
                          },
                          {
                            "type": "@trait_stat",
                            "properties": {
                              "label": {
                                "stringVal": {
                                  "value": "Mint Price"
                                }
                              },
                              "value": {
                                "stringVal": {
                                  "value": "0.08 ETH"
                                }
                              }
                            },
                            "editorId": "traitstat2"
                          }
                        ],
                        "editorId": "row35"
                      },
                      {
                        "type": "container",
                        "properties": {
                          "bg": {
                            "color": {
                              "color": "surface"
                            }
                          },
                          "radius": {
                            "radius": {
                              "topLeft": 0,
                              "topRight": 0,
                              "bottomLeft": 0,
                              "bottomRight": 0,
                              "token": "lg"
                            }
                          },
                          "padding": {
                            "edgeInsets": {
                              "top": 0,
                              "right": 0,
                              "bottom": 0,
                              "left": 0,
                              "token": "lg"
                            }
                          },
                          "border": {
                            "border": {
                              "width": 1,
                              "color": "divider"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "column",
                            "properties": {
                              "spacing": {
                                "stringVal": {
                                  "value": "md"
                                }
                              },
                              "cross_align": {
                                "align": {
                                  "named": "stretch"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "row",
                                "properties": {
                                  "align": {
                                    "align": {
                                      "named": "space_between"
                                    }
                                  }
                                },
                                "children": [
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "Creator Royalties"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "body_medium"
                                        }
                                      },
                                      "font_weight": {
                                        "numberVal": {
                                          "value": 600
                                        }
                                      }
                                    },
                                    "editorId": "text73"
                                  },
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "5.0%"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "body_medium"
                                        }
                                      },
                                      "color": {
                                        "color": {
                                          "color": "primary"
                                        }
                                      },
                                      "font_weight": {
                                        "numberVal": {
                                          "value": 700
                                        }
                                      }
                                    },
                                    "editorId": "text74"
                                  }
                                ],
                                "editorId": "row36"
                              },
                              {
                                "type": "slider",
                                "properties": {
                                  "value": {
                                    "numberVal": {
                                      "value": 5
                                    }
                                  },
                                  "min": {
                                    "numberVal": {
                                      "value": 0
                                    }
                                  },
                                  "max": {
                                    "numberVal": {
                                      "value": 10
                                    }
                                  },
                                  "divisions": {
                                    "numberVal": {
                                      "value": 20
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "primary"
                                    }
                                  }
                                },
                                "editorId": "slider1"
                              }
                            ],
                            "editorId": "column51"
                          }
                        ],
                        "editorId": "container63"
                      }
                    ],
                    "editorId": "column50"
                  },
                  {
                    "type": "container",
                    "properties": {
                      "bg": {
                        "color": {
                          "color": "surface"
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 0,
                          "topRight": 0,
                          "bottomLeft": 0,
                          "bottomRight": 0,
                          "token": "lg"
                        }
                      },
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 0,
                          "bottom": 0,
                          "left": 0,
                          "token": "md"
                        }
                      },
                      "border": {
                        "border": {
                          "width": 1,
                          "color": "divider"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "row",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "md"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "icon",
                            "properties": {
                              "name": {
                                "icon": {
                                  "name": "settings_suggest_rounded"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "secondary_text"
                                }
                              }
                            },
                            "editorId": "icon16"
                          },
                          {
                            "type": "expanded",
                            "children": [
                              {
                                "type": "column",
                                "properties": {
                                  "cross_align": {
                                    "align": {
                                      "named": "start"
                                    }
                                  }
                                },
                                "children": [
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "Reveal Mechanic"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "body_medium"
                                        }
                                      },
                                      "font_weight": {
                                        "numberVal": {
                                          "value": 600
                                        }
                                      }
                                    },
                                    "editorId": "text75"
                                  },
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "Instant reveal on mint"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "body_small"
                                        }
                                      },
                                      "color": {
                                        "color": {
                                          "color": "secondary_text"
                                        }
                                      }
                                    },
                                    "editorId": "text76"
                                  }
                                ],
                                "editorId": "column52"
                              }
                            ],
                            "editorId": "expanded16"
                          },
                          {
                            "type": "@std.switch",
                            "properties": {
                              "active": {
                                "boolVal": {
                                  "value": true
                                }
                              },
                              "variant": {
                                "stringVal": {
                                  "value": "iOS"
                                }
                              }
                            },
                            "editorId": "stdswitch2"
                          }
                        ],
                        "editorId": "row37"
                      }
                    ],
                    "editorId": "container64"
                  }
                ],
                "editorId": "column46"
              },
              {
                "type": "container",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "rightToken": "lg",
                      "leftToken": "lg"
                    }
                  },
                  "margin": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "bottomToken": "lg"
                    }
                  }
                },
                "children": [
                  {
                    "type": "container",
                    "properties": {
                      "bg": {
                        "color": {
                          "color": "error",
                          "opacityPercent": 10
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 0,
                          "topRight": 0,
                          "bottomLeft": 0,
                          "bottomRight": 0,
                          "token": "lg"
                        }
                      },
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 0,
                          "bottom": 0,
                          "left": 0,
                          "token": "md"
                        }
                      },
                      "border": {
                        "border": {
                          "width": 1,
                          "color": "error/20"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "row",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "md"
                            }
                          },
                          "cross_align": {
                            "align": {
                              "named": "start"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "icon",
                            "properties": {
                              "name": {
                                "icon": {
                                  "name": "warning_rounded"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "on_error"
                                }
                              },
                              "size": {
                                "numberVal": {
                                  "value": 20
                                }
                              }
                            },
                            "editorId": "icon17"
                          },
                          {
                            "type": "expanded",
                            "children": [
                              {
                                "type": "text",
                                "properties": {
                                  "content": {
                                    "stringVal": {
                                      "value": "Deployment is permanent. Ensure all metadata and supply counts are final before proceeding."
                                    }
                                  },
                                  "style": {
                                    "textStyle": {
                                      "styleName": "body_small"
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "on_error"
                                    }
                                  }
                                },
                                "editorId": "text77"
                              }
                            ],
                            "editorId": "expanded17"
                          }
                        ],
                        "editorId": "row38"
                      }
                    ],
                    "editorId": "container66"
                  }
                ],
                "editorId": "container65"
              }
            ],
            "editorId": "column44"
          },
          {
            "type": "container",
            "properties": {
              "align_y": {
                "numberVal": {
                  "value": 1
                }
              },
              "height": {
                "px": {
                  "value": 100,
                  "isInfinity": false
                }
              },
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 0,
                  "left": 0,
                  "topToken": "md",
                  "rightToken": "lg",
                  "bottomToken": "md",
                  "leftToken": "lg"
                }
              },
              "bg": {
                "color": {
                  "color": "background"
                }
              },
              "border": {
                "borderSided": {
                  "side": "top",
                  "width": 1,
                  "color": "divider"
                }
              }
            },
            "children": [
              {
                "type": "row",
                "properties": {
                  "spacing": {
                    "stringVal": {
                      "value": "md"
                    }
                  }
                },
                "children": [
                  {
                    "type": "container",
                    "properties": {
                      "width": {
                        "px": {
                          "value": 56,
                          "isInfinity": false
                        }
                      },
                      "height": {
                        "px": {
                          "value": 56,
                          "isInfinity": false
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 0,
                          "topRight": 0,
                          "bottomLeft": 0,
                          "bottomRight": 0,
                          "token": "lg"
                        }
                      },
                      "border": {
                        "border": {
                          "width": 2,
                          "color": "divider"
                        }
                      },
                      "align_child": {
                        "align": {
                          "named": "center"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "icon",
                        "properties": {
                          "name": {
                            "icon": {
                              "name": "save_rounded"
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          }
                        },
                        "editorId": "icon18"
                      }
                    ],
                    "editorId": "container68"
                  },
                  {
                    "type": "expanded",
                    "children": [
                      {
                        "type": "@std.button",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Deploy to Blockchain"
                            }
                          },
                          "variant": {
                            "stringVal": {
                              "value": "primary"
                            }
                          },
                          "size": {
                            "stringVal": {
                              "value": "large"
                            }
                          },
                          "icon": {
                            "stringVal": {
                              "value": "rocket_launch_rounded"
                            }
                          },
                          "full_width": {
                            "boolVal": {
                              "value": true
                            }
                          }
                        },
                        "editorId": "stdbutton10"
                      }
                    ],
                    "editorId": "expanded18"
                  }
                ],
                "editorId": "row39"
              }
            ],
            "editorId": "container67"
          },
          {
            "type": "container",
            "properties": {
              "align_y": {
                "numberVal": {
                  "value": -1
                }
              },
              "height": {
                "px": {
                  "value": 100,
                  "isInfinity": false
                }
              },
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 0,
                  "left": 0,
                  "topToken": "md",
                  "rightToken": "lg",
                  "bottomToken": "md",
                  "leftToken": "lg"
                }
              },
              "gradient": {
                "gradient": {
                  "type": "GRADIENT_TYPE_LINEAR",
                  "direction": "to_bottom",
                  "stops": [
                    {
                      "color": "background/90"
                    },
                    {
                      "color": "background/0"
                    }
                  ]
                }
              }
            },
            "children": [
              {
                "type": "row",
                "properties": {
                  "align": {
                    "align": {
                      "named": "space_between"
                    }
                  }
                },
                "children": [
                  {
                    "type": "container",
                    "properties": {
                      "width": {
                        "px": {
                          "value": 44,
                          "isInfinity": false
                        }
                      },
                      "height": {
                        "px": {
                          "value": 44,
                          "isInfinity": false
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 0,
                          "topRight": 0,
                          "bottomLeft": 0,
                          "bottomRight": 0,
                          "token": "full"
                        }
                      },
                      "bg": {
                        "color": {
                          "color": "surface"
                        }
                      },
                      "border": {
                        "border": {
                          "width": 1,
                          "color": "divider"
                        }
                      },
                      "align_child": {
                        "align": {
                          "named": "center"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "icon",
                        "properties": {
                          "name": {
                            "icon": {
                              "name": "close_rounded"
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          }
                        },
                        "editorId": "icon19"
                      }
                    ],
                    "editorId": "container70"
                  },
                  {
                    "type": "container",
                    "properties": {
                      "bg": {
                        "color": {
                          "color": "accent"
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 0,
                          "topRight": 0,
                          "bottomLeft": 0,
                          "bottomRight": 0,
                          "token": "full"
                        }
                      },
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 0,
                          "bottom": 0,
                          "left": 0,
                          "topToken": "sm",
                          "rightToken": "lg",
                          "bottomToken": "sm",
                          "leftToken": "lg"
                        }
                      },
                      "shadow": {
                        "stringVal": {
                          "value": "md"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "text",
                        "properties": {
                          "content": {
                            "stringVal": {
                              "value": "Pro Access"
                            }
                          },
                          "style": {
                            "textStyle": {
                              "styleName": "label_large"
                            }
                          },
                          "color": {
                            "color": {
                              "color": "#000000"
                            }
                          },
                          "font_weight": {
                            "numberVal": {
                              "value": 800
                            }
                          }
                        },
                        "editorId": "text78"
                      }
                    ],
                    "editorId": "container71"
                  }
                ],
                "editorId": "row40"
              }
            ],
            "editorId": "container69"
          }
        ],
        "editorId": "stack8"
      }
    ],
    "editorId": "scaffold5"
  }
}
```

### 6. My Collection

- Frame ID: `frame6`
- Original page prompt: "A grid view of all generated and minted NFTs owned by the user"
- Follow-up prompts: _None_

#### DslDocument (JSON)

```json
{
  "root": {
    "type": "scaffold",
    "properties": {
      "bg": {
        "color": {
          "color": "background"
        }
      }
    },
    "children": [
      {
        "type": "stack",
        "children": [
          {
            "type": "container",
            "properties": {
              "align": {
                "align": {
                  "named": "top_left"
                }
              }
            },
            "children": [
              {
                "type": "shader_fill",
                "properties": {
                  "preset": {
                    "stringVal": {
                      "value": "neonDusk"
                    }
                  },
                  "gradient_angle": {
                    "numberVal": {
                      "value": 135
                    }
                  },
                  "color0": {
                    "color": {
                      "color": "primary",
                      "opacityPercent": 30
                    }
                  },
                  "color1": {
                    "color": {
                      "color": "background"
                    }
                  },
                  "color2": {
                    "color": {
                      "color": "secondary",
                      "opacityPercent": 20
                    }
                  },
                  "width": {
                    "px": {
                      "value": 440,
                      "isInfinity": false
                    }
                  },
                  "height": {
                    "px": {
                      "value": 400,
                      "isInfinity": false
                    }
                  }
                },
                "editorId": "shaderfill6"
              }
            ],
            "editorId": "container72"
          },
          {
            "type": "column",
            "properties": {
              "scroll": {
                "boolVal": {
                  "value": true
                }
              },
              "cross_align": {
                "align": {
                  "named": "stretch"
                }
              },
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 40,
                  "left": 0
                }
              }
            },
            "children": [
              {
                "type": "container",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 60,
                      "right": 24,
                      "bottom": 24,
                      "left": 24
                    }
                  }
                },
                "children": [
                  {
                    "type": "row",
                    "properties": {
                      "align": {
                        "align": {
                          "named": "space_between"
                        }
                      },
                      "cross_align": {
                        "align": {
                          "named": "center"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "column",
                        "properties": {
                          "cross_align": {
                            "align": {
                              "named": "start"
                            }
                          },
                          "spacing": {
                            "stringVal": {
                              "value": "xs"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "My Collection"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "headline_medium"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "primary_text"
                                }
                              },
                              "font_weight": {
                                "numberVal": {
                                  "value": 900
                                }
                              }
                            },
                            "editorId": "text79"
                          },
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "32 Unique Characters"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "body_medium"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "secondary_text"
                                }
                              }
                            },
                            "editorId": "text80"
                          }
                        ],
                        "editorId": "column54"
                      },
                      {
                        "type": "container",
                        "properties": {
                          "width": {
                            "px": {
                              "value": 48,
                              "isInfinity": false
                            }
                          },
                          "height": {
                            "px": {
                              "value": 48,
                              "isInfinity": false
                            }
                          },
                          "radius": {
                            "radius": {
                              "topLeft": 0,
                              "topRight": 0,
                              "bottomLeft": 0,
                              "bottomRight": 0,
                              "token": "full"
                            }
                          },
                          "bg": {
                            "color": {
                              "color": "surface"
                            }
                          },
                          "border": {
                            "border": {
                              "width": 1,
                              "color": "divider"
                            }
                          },
                          "align_child": {
                            "align": {
                              "named": "center"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "icon",
                            "properties": {
                              "name": {
                                "icon": {
                                  "name": "auto_awesome_rounded"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "accent"
                                }
                              },
                              "size": {
                                "numberVal": {
                                  "value": 24
                                }
                              }
                            },
                            "editorId": "icon20"
                          }
                        ],
                        "editorId": "container74"
                      }
                    ],
                    "editorId": "row41"
                  }
                ],
                "editorId": "container73"
              },
              {
                "type": "row",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 24,
                      "bottom": 0,
                      "left": 24
                    }
                  },
                  "spacing": {
                    "stringVal": {
                      "value": "md"
                    }
                  }
                },
                "children": [
                  {
                    "type": "expanded",
                    "children": [
                      {
                        "type": "@stat_chip",
                        "properties": {
                          "value": {
                            "stringVal": {
                              "value": "12"
                            }
                          },
                          "label": {
                            "stringVal": {
                              "value": "Minted"
                            }
                          }
                        },
                        "editorId": "statchip1"
                      }
                    ],
                    "editorId": "expanded19"
                  },
                  {
                    "type": "expanded",
                    "children": [
                      {
                        "type": "@stat_chip",
                        "properties": {
                          "value": {
                            "stringVal": {
                              "value": "20"
                            }
                          },
                          "label": {
                            "stringVal": {
                              "value": "Drafts"
                            }
                          }
                        },
                        "editorId": "statchip2"
                      }
                    ],
                    "editorId": "expanded20"
                  },
                  {
                    "type": "expanded",
                    "children": [
                      {
                        "type": "@stat_chip",
                        "properties": {
                          "value": {
                            "stringVal": {
                              "value": "842"
                            }
                          },
                          "label": {
                            "stringVal": {
                              "value": "Score"
                            }
                          }
                        },
                        "editorId": "statchip3"
                      }
                    ],
                    "editorId": "expanded21"
                  }
                ],
                "editorId": "row42"
              },
              {
                "type": "row",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 24,
                      "bottom": 0,
                      "left": 24,
                      "topToken": "lg",
                      "bottomToken": "md"
                    }
                  },
                  "spacing": {
                    "stringVal": {
                      "value": "sm"
                    }
                  },
                  "scroll": {
                    "boolVal": {
                      "value": true
                    }
                  }
                },
                "children": [
                  {
                    "type": "chip",
                    "properties": {
                      "content": {
                        "stringVal": {
                          "value": "All Items"
                        }
                      },
                      "selected": {
                        "boolVal": {
                          "value": true
                        }
                      },
                      "bg": {
                        "color": {
                          "color": "primary"
                        }
                      },
                      "color": {
                        "color": {
                          "color": "on_primary"
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 0,
                          "topRight": 0,
                          "bottomLeft": 0,
                          "bottomRight": 0,
                          "token": "full"
                        }
                      }
                    },
                    "editorId": "chip2"
                  },
                  {
                    "type": "chip",
                    "properties": {
                      "content": {
                        "stringVal": {
                          "value": "Minted"
                        }
                      },
                      "selected": {
                        "boolVal": {
                          "value": false
                        }
                      },
                      "bg": {
                        "color": {
                          "color": "surface"
                        }
                      },
                      "color": {
                        "color": {
                          "color": "primary_text"
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 0,
                          "topRight": 0,
                          "bottomLeft": 0,
                          "bottomRight": 0,
                          "token": "full"
                        }
                      }
                    },
                    "editorId": "chip3"
                  },
                  {
                    "type": "chip",
                    "properties": {
                      "content": {
                        "stringVal": {
                          "value": "Drafts"
                        }
                      },
                      "selected": {
                        "boolVal": {
                          "value": false
                        }
                      },
                      "bg": {
                        "color": {
                          "color": "surface"
                        }
                      },
                      "color": {
                        "color": {
                          "color": "primary_text"
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 0,
                          "topRight": 0,
                          "bottomLeft": 0,
                          "bottomRight": 0,
                          "token": "full"
                        }
                      }
                    },
                    "editorId": "chip4"
                  },
                  {
                    "type": "chip",
                    "properties": {
                      "content": {
                        "stringVal": {
                          "value": "Legendary"
                        }
                      },
                      "selected": {
                        "boolVal": {
                          "value": false
                        }
                      },
                      "bg": {
                        "color": {
                          "color": "surface"
                        }
                      },
                      "color": {
                        "color": {
                          "color": "primary_text"
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 0,
                          "topRight": 0,
                          "bottomLeft": 0,
                          "bottomRight": 0,
                          "token": "full"
                        }
                      }
                    },
                    "editorId": "chip5"
                  }
                ],
                "editorId": "row43"
              },
              {
                "type": "container",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 24,
                      "bottom": 0,
                      "left": 24
                    }
                  }
                },
                "children": [
                  {
                    "type": "column",
                    "properties": {
                      "spacing": {
                        "stringVal": {
                          "value": "md"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "row",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "md"
                            }
                          },
                          "cross_align": {
                            "align": {
                              "named": "start"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "expanded",
                            "children": [
                              {
                                "type": "@collection_card__27c983ac",
                                "properties": {
                                  "name": {
                                    "stringVal": {
                                      "value": "Cyber Neon Gopher"
                                    }
                                  },
                                  "id": {
                                    "stringVal": {
                                      "value": "4021"
                                    }
                                  },
                                  "rarity": {
                                    "stringVal": {
                                      "value": "98.2"
                                    }
                                  },
                                  "img_desc": {
                                    "stringVal": {
                                      "value": "neon cyberpunk animal nft portrait"
                                    }
                                  },
                                  "is_minted": {
                                    "boolVal": {
                                      "value": true
                                    }
                                  }
                                },
                                "editorId": "collectioncard27c983ac1"
                              }
                            ],
                            "editorId": "expanded22"
                          },
                          {
                            "type": "expanded",
                            "children": [
                              {
                                "type": "@collection_card__27c983ac",
                                "properties": {
                                  "name": {
                                    "stringVal": {
                                      "value": "Acid Punk Ape"
                                    }
                                  },
                                  "id": {
                                    "stringVal": {
                                      "value": "8829"
                                    }
                                  },
                                  "rarity": {
                                    "stringVal": {
                                      "value": "72.5"
                                    }
                                  },
                                  "img_desc": {
                                    "stringVal": {
                                      "value": "vibrant acid punk character nft"
                                    }
                                  },
                                  "is_minted": {
                                    "boolVal": {
                                      "value": false
                                    }
                                  }
                                },
                                "editorId": "collectioncard27c983ac2"
                              }
                            ],
                            "editorId": "expanded23"
                          }
                        ],
                        "editorId": "row44"
                      },
                      {
                        "type": "row",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "md"
                            }
                          },
                          "cross_align": {
                            "align": {
                              "named": "start"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "expanded",
                            "children": [
                              {
                                "type": "@collection_card__27c983ac",
                                "properties": {
                                  "name": {
                                    "stringVal": {
                                      "value": "Void Walker"
                                    }
                                  },
                                  "id": {
                                    "stringVal": {
                                      "value": "1022"
                                    }
                                  },
                                  "rarity": {
                                    "stringVal": {
                                      "value": "99.9"
                                    }
                                  },
                                  "img_desc": {
                                    "stringVal": {
                                      "value": "dark cosmic entity nft portrait"
                                    }
                                  },
                                  "is_minted": {
                                    "boolVal": {
                                      "value": true
                                    }
                                  }
                                },
                                "editorId": "collectioncard27c983ac3"
                              }
                            ],
                            "editorId": "expanded24"
                          },
                          {
                            "type": "expanded",
                            "children": [
                              {
                                "type": "@collection_card__27c983ac",
                                "properties": {
                                  "name": {
                                    "stringVal": {
                                      "value": "Glitch Ghost"
                                    }
                                  },
                                  "id": {
                                    "stringVal": {
                                      "value": "5541"
                                    }
                                  },
                                  "rarity": {
                                    "stringVal": {
                                      "value": "45.1"
                                    }
                                  },
                                  "img_desc": {
                                    "stringVal": {
                                      "value": "glitch art ghost nft"
                                    }
                                  },
                                  "is_minted": {
                                    "boolVal": {
                                      "value": false
                                    }
                                  }
                                },
                                "editorId": "collectioncard27c983ac4"
                              }
                            ],
                            "editorId": "expanded25"
                          }
                        ],
                        "editorId": "row45"
                      },
                      {
                        "type": "row",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "md"
                            }
                          },
                          "cross_align": {
                            "align": {
                              "named": "start"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "expanded",
                            "children": [
                              {
                                "type": "@collection_card__27c983ac",
                                "properties": {
                                  "name": {
                                    "stringVal": {
                                      "value": "Mecha Rabbit"
                                    }
                                  },
                                  "id": {
                                    "stringVal": {
                                      "value": "2291"
                                    }
                                  },
                                  "rarity": {
                                    "stringVal": {
                                      "value": "88.4"
                                    }
                                  },
                                  "img_desc": {
                                    "stringVal": {
                                      "value": "robotic mecha rabbit nft"
                                    }
                                  },
                                  "is_minted": {
                                    "boolVal": {
                                      "value": true
                                    }
                                  }
                                },
                                "editorId": "collectioncard27c983ac5"
                              }
                            ],
                            "editorId": "expanded26"
                          },
                          {
                            "type": "expanded",
                            "children": [
                              {
                                "type": "@collection_card__27c983ac",
                                "properties": {
                                  "name": {
                                    "stringVal": {
                                      "value": "Solar Flare"
                                    }
                                  },
                                  "id": {
                                    "stringVal": {
                                      "value": "3310"
                                    }
                                  },
                                  "rarity": {
                                    "stringVal": {
                                      "value": "61.2"
                                    }
                                  },
                                  "img_desc": {
                                    "stringVal": {
                                      "value": "fire element character nft"
                                    }
                                  },
                                  "is_minted": {
                                    "boolVal": {
                                      "value": true
                                    }
                                  }
                                },
                                "editorId": "collectioncard27c983ac6"
                              }
                            ],
                            "editorId": "expanded27"
                          }
                        ],
                        "editorId": "row46"
                      }
                    ],
                    "editorId": "column55"
                  }
                ],
                "editorId": "container75"
              },
              {
                "type": "sizedbox",
                "properties": {
                  "height": {
                    "px": {
                      "value": 80,
                      "isInfinity": false
                    }
                  }
                },
                "editorId": "sizedbox2"
              }
            ],
            "editorId": "column53"
          },
          {
            "type": "container",
            "properties": {
              "height": {
                "px": {
                  "value": 50,
                  "isInfinity": false
                }
              },
              "width": {
                "px": {
                  "value": "Infinity",
                  "isInfinity": true
                }
              },
              "align_y": {
                "numberVal": {
                  "value": -1
                }
              }
            },
            "children": [
              {
                "type": "backdrop",
                "properties": {
                  "blur": {
                    "numberVal": {
                      "value": 10
                    }
                  }
                },
                "editorId": "backdrop1"
              }
            ],
            "editorId": "container76"
          }
        ],
        "editorId": "stack10"
      },
      {
        "type": "fab",
        "properties": {
          "icon": {
            "icon": {
              "name": "add_rounded"
            }
          },
          "label": {
            "stringVal": {
              "value": "Generate New"
            }
          },
          "bg": {
            "color": {
              "color": "primary"
            }
          },
          "color": {
            "color": {
              "color": "on_primary"
            }
          },
          "radius": {
            "radius": {
              "topLeft": 0,
              "topRight": 0,
              "bottomLeft": 0,
              "bottomRight": 0,
              "token": "full"
            }
          }
        },
        "editorId": "fab1"
      }
    ],
    "editorId": "scaffold6"
  }
}
```

### 7. Profile and Settings

- Frame ID: `frame7`
- Original page prompt: "User profile, wallet balance, and app configuration settings"
- Follow-up prompts: _None_

#### DslDocument (JSON)

```json
{
  "root": {
    "type": "scaffold",
    "properties": {
      "bg": {
        "color": {
          "color": "background"
        }
      }
    },
    "children": [
      {
        "type": "column",
        "properties": {
          "scroll": {
            "boolVal": {
              "value": true
            }
          },
          "cross_align": {
            "align": {
              "named": "stretch"
            }
          }
        },
        "children": [
          {
            "type": "stack",
            "children": [
              {
                "type": "shader_fill",
                "properties": {
                  "preset": {
                    "stringVal": {
                      "value": "neonDusk"
                    }
                  },
                  "gradient_angle": {
                    "numberVal": {
                      "value": 180
                    }
                  },
                  "color0": {
                    "color": {
                      "color": "primary"
                    }
                  },
                  "color1": {
                    "color": {
                      "color": "background"
                    }
                  },
                  "color2": {
                    "color": {
                      "color": "secondary"
                    }
                  },
                  "height": {
                    "px": {
                      "value": 320,
                      "isInfinity": false
                    }
                  }
                },
                "editorId": "shaderfill7"
              },
              {
                "type": "column",
                "properties": {
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "rightToken": "lg",
                      "leftToken": "lg"
                    }
                  },
                  "cross_align": {
                    "align": {
                      "named": "stretch"
                    }
                  }
                },
                "children": [
                  {
                    "type": "sizedbox",
                    "properties": {
                      "height": {
                        "px": {
                          "value": 60,
                          "isInfinity": false
                        }
                      }
                    },
                    "editorId": "sizedbox3"
                  },
                  {
                    "type": "row",
                    "properties": {
                      "align": {
                        "align": {
                          "named": "space_between"
                        }
                      },
                      "cross_align": {
                        "align": {
                          "named": "center"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "row",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "md"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "container",
                            "properties": {
                              "width": {
                                "px": {
                                  "value": 84,
                                  "isInfinity": false
                                }
                              },
                              "height": {
                                "px": {
                                  "value": 84,
                                  "isInfinity": false
                                }
                              },
                              "radius": {
                                "radius": {
                                  "topLeft": 32,
                                  "topRight": 32,
                                  "bottomLeft": 32,
                                  "bottomRight": 32
                                }
                              },
                              "border": {
                                "border": {
                                  "width": 3,
                                  "color": "primary"
                                }
                              },
                              "padding": {
                                "edgeInsets": {
                                  "top": 4,
                                  "right": 4,
                                  "bottom": 4,
                                  "left": 4
                                }
                              },
                              "bg": {
                                "color": {
                                  "color": "background"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "container",
                                "properties": {
                                  "radius": {
                                    "radius": {
                                      "topLeft": 24,
                                      "topRight": 24,
                                      "bottomLeft": 24,
                                      "bottomRight": 24
                                    }
                                  },
                                  "clip": {
                                    "boolVal": {
                                      "value": true
                                    }
                                  },
                                  "bg": {
                                    "color": {
                                      "color": "surface"
                                    }
                                  }
                                },
                                "children": [
                                  {
                                    "type": "image",
                                    "properties": {
                                      "source_desc": {
                                        "imageSource": {
                                          "type": "IMAGE_SOURCE_TYPE_URL",
                                          "value": "https://dimg.dreamflow.cloud/v1/image/neon+cyberpunk+avatar+3d+render"
                                        }
                                      },
                                      "fit": {
                                        "stringVal": {
                                          "value": "cover"
                                        }
                                      }
                                    },
                                    "editorId": "image7"
                                  }
                                ],
                                "editorId": "container78"
                              }
                            ],
                            "editorId": "container77"
                          },
                          {
                            "type": "column",
                            "properties": {
                              "cross_align": {
                                "align": {
                                  "named": "start"
                                }
                              },
                              "spacing": {
                                "stringVal": {
                                  "value": "xs"
                                }
                              }
                            },
                            "children": [
                              {
                                "type": "text",
                                "properties": {
                                  "content": {
                                    "stringVal": {
                                      "value": "Alex Rivers"
                                    }
                                  },
                                  "style": {
                                    "textStyle": {
                                      "styleName": "title_large"
                                    }
                                  },
                                  "color": {
                                    "color": {
                                      "color": "primary_text"
                                    }
                                  },
                                  "font_weight": {
                                    "numberVal": {
                                      "value": 800
                                    }
                                  }
                                },
                                "editorId": "text81"
                              },
                              {
                                "type": "container",
                                "properties": {
                                  "bg": {
                                    "color": {
                                      "color": "accent"
                                    }
                                  },
                                  "radius": {
                                    "radius": {
                                      "topLeft": 0,
                                      "topRight": 0,
                                      "bottomLeft": 0,
                                      "bottomRight": 0,
                                      "token": "full"
                                    }
                                  },
                                  "padding": {
                                    "edgeInsets": {
                                      "top": 0,
                                      "right": 0,
                                      "bottom": 0,
                                      "left": 0,
                                      "topToken": "xs",
                                      "rightToken": "md",
                                      "bottomToken": "xs",
                                      "leftToken": "md"
                                    }
                                  }
                                },
                                "children": [
                                  {
                                    "type": "text",
                                    "properties": {
                                      "content": {
                                        "stringVal": {
                                          "value": "PRO GEN"
                                        }
                                      },
                                      "color": {
                                        "color": {
                                          "color": "background"
                                        }
                                      },
                                      "style": {
                                        "textStyle": {
                                          "styleName": "label_small"
                                        }
                                      },
                                      "font_weight": {
                                        "numberVal": {
                                          "value": 900
                                        }
                                      }
                                    },
                                    "editorId": "text82"
                                  }
                                ],
                                "editorId": "container79"
                              }
                            ],
                            "editorId": "column58"
                          }
                        ],
                        "editorId": "row48"
                      },
                      {
                        "type": "iconbutton",
                        "properties": {
                          "name": {
                            "icon": {
                              "name": "edit_note_rounded"
                            }
                          },
                          "bg": {
                            "color": {
                              "color": "surface"
                            }
                          },
                          "radius": {
                            "radius": {
                              "topLeft": 0,
                              "topRight": 0,
                              "bottomLeft": 0,
                              "bottomRight": 0,
                              "token": "full"
                            }
                          },
                          "color": {
                            "color": {
                              "color": "primary_text"
                            }
                          },
                          "size": {
                            "numberVal": {
                              "value": 24
                            }
                          }
                        },
                        "editorId": "iconbutton6"
                      }
                    ],
                    "editorId": "row47"
                  },
                  {
                    "type": "sizedbox",
                    "properties": {
                      "height": {
                        "stringVal": {
                          "value": "lg"
                        }
                      }
                    },
                    "editorId": "sizedbox4"
                  },
                  {
                    "type": "@balance_card",
                    "editorId": "balancecard1"
                  }
                ],
                "editorId": "column57"
              }
            ],
            "editorId": "stack11"
          },
          {
            "type": "row",
            "properties": {
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 0,
                  "left": 0,
                  "token": "lg"
                }
              },
              "spacing": {
                "stringVal": {
                  "value": "md"
                }
              }
            },
            "children": [
              {
                "type": "expanded",
                "children": [
                  {
                    "type": "container",
                    "properties": {
                      "bg": {
                        "color": {
                          "color": "surface"
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 24,
                          "topRight": 24,
                          "bottomLeft": 24,
                          "bottomRight": 24
                        }
                      },
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 0,
                          "bottom": 0,
                          "left": 0,
                          "token": "md"
                        }
                      },
                      "border": {
                        "border": {
                          "width": 1,
                          "color": "divider/30"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "column",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "xs"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "124"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "title_large"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "primary_text"
                                }
                              },
                              "font_weight": {
                                "numberVal": {
                                  "value": 800
                                }
                              }
                            },
                            "editorId": "text83"
                          },
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "Minted"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "label_small"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "secondary_text"
                                }
                              }
                            },
                            "editorId": "text84"
                          }
                        ],
                        "editorId": "column59"
                      }
                    ],
                    "editorId": "container80"
                  }
                ],
                "editorId": "expanded28"
              },
              {
                "type": "expanded",
                "children": [
                  {
                    "type": "container",
                    "properties": {
                      "bg": {
                        "color": {
                          "color": "surface"
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 24,
                          "topRight": 24,
                          "bottomLeft": 24,
                          "bottomRight": 24
                        }
                      },
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 0,
                          "bottom": 0,
                          "left": 0,
                          "token": "md"
                        }
                      },
                      "border": {
                        "border": {
                          "width": 1,
                          "color": "divider/30"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "column",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "xs"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "8.2"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "title_large"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "accent"
                                }
                              },
                              "font_weight": {
                                "numberVal": {
                                  "value": 800
                                }
                              }
                            },
                            "editorId": "text85"
                          },
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "Rarity Score"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "label_small"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "secondary_text"
                                }
                              }
                            },
                            "editorId": "text86"
                          }
                        ],
                        "editorId": "column60"
                      }
                    ],
                    "editorId": "container81"
                  }
                ],
                "editorId": "expanded29"
              },
              {
                "type": "expanded",
                "children": [
                  {
                    "type": "container",
                    "properties": {
                      "bg": {
                        "color": {
                          "color": "surface"
                        }
                      },
                      "radius": {
                        "radius": {
                          "topLeft": 24,
                          "topRight": 24,
                          "bottomLeft": 24,
                          "bottomRight": 24
                        }
                      },
                      "padding": {
                        "edgeInsets": {
                          "top": 0,
                          "right": 0,
                          "bottom": 0,
                          "left": 0,
                          "token": "md"
                        }
                      },
                      "border": {
                        "border": {
                          "width": 1,
                          "color": "divider/30"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "column",
                        "properties": {
                          "spacing": {
                            "stringVal": {
                              "value": "xs"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "Top 5%"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "title_large"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "success"
                                }
                              },
                              "font_weight": {
                                "numberVal": {
                                  "value": 800
                                }
                              }
                            },
                            "editorId": "text87"
                          },
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "Ranking"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "label_small"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "secondary_text"
                                }
                              }
                            },
                            "editorId": "text88"
                          }
                        ],
                        "editorId": "column61"
                      }
                    ],
                    "editorId": "container82"
                  }
                ],
                "editorId": "expanded30"
              }
            ],
            "editorId": "row49"
          },
          {
            "type": "column",
            "properties": {
              "padding": {
                "edgeInsets": {
                  "top": 0,
                  "right": 0,
                  "bottom": 0,
                  "left": 0,
                  "rightToken": "lg",
                  "leftToken": "lg"
                }
              },
              "cross_align": {
                "align": {
                  "named": "stretch"
                }
              },
              "spacing": {
                "stringVal": {
                  "value": "sm"
                }
              }
            },
            "children": [
              {
                "type": "text",
                "properties": {
                  "content": {
                    "stringVal": {
                      "value": "App Settings"
                    }
                  },
                  "style": {
                    "textStyle": {
                      "styleName": "label_large"
                    }
                  },
                  "color": {
                    "color": {
                      "color": "secondary_text"
                    }
                  },
                  "font_weight": {
                    "numberVal": {
                      "value": 700
                    }
                  },
                  "margin": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "bottomToken": "sm"
                    }
                  }
                },
                "editorId": "text89"
              },
              {
                "type": "@settings_tile",
                "properties": {
                  "title": {
                    "stringVal": {
                      "value": "Generation Engine"
                    }
                  },
                  "subtitle": {
                    "stringVal": {
                      "value": "High-quality rendering enabled"
                    }
                  },
                  "icon": {
                    "stringVal": {
                      "value": "auto_awesome_rounded"
                    }
                  },
                  "icon_bg": {
                    "stringVal": {
                      "value": "primary/13"
                    }
                  },
                  "icon_color": {
                    "stringVal": {
                      "value": "primary"
                    }
                  }
                },
                "editorId": "settingstile1"
              },
              {
                "type": "@settings_tile",
                "properties": {
                  "title": {
                    "stringVal": {
                      "value": "Auto-Mint to Wallet"
                    }
                  },
                  "subtitle": {
                    "stringVal": {
                      "value": "Direct bridge to OpenSea"
                    }
                  },
                  "icon": {
                    "stringVal": {
                      "value": "rocket_launch_rounded"
                    }
                  },
                  "icon_bg": {
                    "stringVal": {
                      "value": "secondary/13"
                    }
                  },
                  "icon_color": {
                    "stringVal": {
                      "value": "accent"
                    }
                  }
                },
                "editorId": "settingstile2"
              },
              {
                "type": "@settings_tile",
                "properties": {
                  "title": {
                    "stringVal": {
                      "value": "Security & Keys"
                    }
                  },
                  "subtitle": {
                    "stringVal": {
                      "value": "Biometric lock and seed phrase"
                    }
                  },
                  "icon": {
                    "stringVal": {
                      "value": "shield_rounded"
                    }
                  },
                  "icon_bg": {
                    "color": {
                      "color": "#00C85320"
                    }
                  },
                  "icon_color": {
                    "stringVal": {
                      "value": "success"
                    }
                  }
                },
                "editorId": "settingstile3"
              },
              {
                "type": "@settings_tile",
                "properties": {
                  "title": {
                    "stringVal": {
                      "value": "Notifications"
                    }
                  },
                  "subtitle": {
                    "stringVal": {
                      "value": "Mint success and rarity alerts"
                    }
                  },
                  "icon": {
                    "stringVal": {
                      "value": "notifications_active_rounded"
                    }
                  },
                  "icon_bg": {
                    "stringVal": {
                      "value": "accent/13"
                    }
                  },
                  "icon_color": {
                    "stringVal": {
                      "value": "accent"
                    }
                  }
                },
                "editorId": "settingstile4"
              },
              {
                "type": "sizedbox",
                "properties": {
                  "height": {
                    "stringVal": {
                      "value": "md"
                    }
                  }
                },
                "editorId": "sizedbox5"
              },
              {
                "type": "text",
                "properties": {
                  "content": {
                    "stringVal": {
                      "value": "Account"
                    }
                  },
                  "style": {
                    "textStyle": {
                      "styleName": "label_large"
                    }
                  },
                  "color": {
                    "color": {
                      "color": "secondary_text"
                    }
                  },
                  "font_weight": {
                    "numberVal": {
                      "value": 700
                    }
                  },
                  "margin": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "bottomToken": "sm"
                    }
                  }
                },
                "editorId": "text90"
              },
              {
                "type": "container",
                "properties": {
                  "bg": {
                    "color": {
                      "color": "surface"
                    }
                  },
                  "radius": {
                    "radius": {
                      "topLeft": 24,
                      "topRight": 24,
                      "bottomLeft": 24,
                      "bottomRight": 24
                    }
                  },
                  "padding": {
                    "edgeInsets": {
                      "top": 0,
                      "right": 0,
                      "bottom": 0,
                      "left": 0,
                      "token": "md"
                    }
                  },
                  "border": {
                    "border": {
                      "width": 1,
                      "color": "divider/30"
                    }
                  }
                },
                "children": [
                  {
                    "type": "column",
                    "properties": {
                      "spacing": {
                        "stringVal": {
                          "value": "md"
                        }
                      }
                    },
                    "children": [
                      {
                        "type": "@std.switch",
                        "properties": {
                          "label": {
                            "stringVal": {
                              "value": "Dark Mode Aura"
                            }
                          },
                          "active": {
                            "boolVal": {
                              "value": true
                            }
                          }
                        },
                        "editorId": "stdswitch3"
                      },
                      {
                        "type": "divider",
                        "properties": {
                          "color": {
                            "color": {
                              "color": "divider",
                              "opacityPercent": 30
                            }
                          }
                        },
                        "editorId": "divider6"
                      },
                      {
                        "type": "@std.switch",
                        "properties": {
                          "label": {
                            "stringVal": {
                              "value": "Haptic Feedback"
                            }
                          },
                          "active": {
                            "boolVal": {
                              "value": true
                            }
                          }
                        },
                        "editorId": "stdswitch4"
                      },
                      {
                        "type": "divider",
                        "properties": {
                          "color": {
                            "color": {
                              "color": "divider",
                              "opacityPercent": 30
                            }
                          }
                        },
                        "editorId": "divider7"
                      },
                      {
                        "type": "row",
                        "properties": {
                          "align": {
                            "align": {
                              "named": "space_between"
                            }
                          }
                        },
                        "children": [
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "App Version"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "body_medium"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "primary_text"
                                }
                              }
                            },
                            "editorId": "text91"
                          },
                          {
                            "type": "text",
                            "properties": {
                              "content": {
                                "stringVal": {
                                  "value": "v2.4.0-pro"
                                }
                              },
                              "style": {
                                "textStyle": {
                                  "styleName": "body_medium"
                                }
                              },
                              "color": {
                                "color": {
                                  "color": "secondary_text"
                                }
                              }
                            },
                            "editorId": "text92"
                          }
                        ],
                        "editorId": "row50"
                      }
                    ],
                    "editorId": "column63"
                  }
                ],
                "editorId": "container83"
              },
              {
                "type": "sizedbox",
                "properties": {
                  "height": {
                    "stringVal": {
                      "value": "lg"
                    }
                  }
                },
                "editorId": "sizedbox6"
              },
              {
                "type": "@std.button",
                "properties": {
                  "content": {
                    "stringVal": {
                      "value": "Sign Out"
                    }
                  },
                  "variant": {
                    "stringVal": {
                      "value": "destructive"
                    }
                  },
                  "icon": {
                    "stringVal": {
                      "value": "logout_rounded"
                    }
                  },
                  "size": {
                    "stringVal": {
                      "value": "large"
                    }
                  },
                  "full_width": {
                    "boolVal": {
                      "value": true
                    }
                  }
                },
                "editorId": "stdbutton11"
              },
              {
                "type": "sizedbox",
                "properties": {
                  "height": {
                    "px": {
                      "value": 40,
                      "isInfinity": false
                    }
                  }
                },
                "editorId": "sizedbox7"
              }
            ],
            "editorId": "column62"
          }
        ],
        "editorId": "column56"
      }
    ],
    "editorId": "scaffold7"
  }
}
```