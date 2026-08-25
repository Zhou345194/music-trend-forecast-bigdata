$(function () {
  map();
  function map() {
    // 添加省份城市坐标数据
    const citiesCoordMap = {
      浙江: {
        杭州: [120.16, 30.28],
        宁波: [121.62, 29.87],
        温州: [120.7, 28.0],
        嘉兴: [120.75, 30.75],
        湖州: [120.1, 30.86],
        绍兴: [120.58, 30.01],
        金华: [119.64, 29.12],
        衢州: [118.87, 28.93],
        舟山: [122.21, 29.98],
        台州: [121.42, 28.66],
        丽水: [119.92, 28.45],
      },
      江苏: {
        南京: [118.78, 32.07],
        无锡: [120.29, 31.59],
        徐州: [117.18, 34.26],
        常州: [119.95, 31.79],
        苏州: [120.58, 31.3],
        南通: [120.86, 32.01],
        连云港: [119.16, 34.59],
        淮安: [119.15, 33.5],
        盐城: [120.13, 33.38],
        扬州: [119.42, 32.39],
        镇江: [119.44, 32.2],
        泰州: [119.9, 32.49],
        宿迁: [118.28, 33.96],
      },
      广东: {
        广州: [113.27, 23.13],
        深圳: [114.07, 22.62],
        珠海: [113.52, 22.3],
        汕头: [116.69, 23.39],
        韶关: [113.6, 24.82],
        佛山: [113.12, 23.02],
        江门: [113.09, 22.58],
        湛江: [110.36, 21.27],
        茂名: [110.92, 21.66],
        肇庆: [112.47, 23.05],
        惠州: [114.42, 23.12],
        梅州: [116.12, 24.28],
        汕尾: [115.37, 22.78],
      },
    };

    function generateMockCityData(provinceName) {
      const cities = citiesCoordMap[provinceName];
      if (!cities) return [];

      return Object.entries(cities).map(([city, coord]) => ({
        name: city,
        value: [...coord, Math.floor(Math.random() * 1000)], // [经度, 纬度, 数值]
      }));
    }

    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.getElementById("map_1"));
    var data = [
      { name: "海门", value: 69 },
      { name: "鄂尔多斯", value: 12 },
      { name: "招远", value: 12 },
      { name: "舟山", value: 12 },
      { name: "齐齐哈尔", value: 14 },
      { name: "盐城", value: 15 },
      { name: "赤峰", value: 16 },
      { name: "青岛", value: 18 },

      { name: "莱州", value: 32 },
      { name: "湖州", value: 32 },
      { name: "汕头", value: 32 },
      { name: "昆山", value: 33 },
      { name: "宁波", value: 33 },
      { name: "湛江", value: 33 },

      { name: "宿迁", value: 43 },
      { name: "咸阳", value: 43 },
      { name: "铜川", value: 44 },
      { name: "平度", value: 44 },
      { name: "佛山", value: 44 },
      { name: "海口", value: 44 },
      { name: "江门", value: 45 },
      { name: "章丘", value: 45 },
      { name: "肇庆", value: 46 },
      { name: "大连", value: 47 },
      { name: "临汾", value: 47 },
    ];
    var geoCoordMap = {
      海门: [121.15, 31.89],
      福州: [119.3, 26.08],
      瓦房店: [121.979603, 39.627114],
      即墨: [120.45, 36.38],
      抚顺: [123.97, 41.97],
      玉溪: [102.52, 24.35],
      张家口: [114.87, 40.82],
      阳泉: [113.57, 37.85],
      莱州: [119.942327, 37.177017],
      湖州: [120.1, 30.86],
      汕头: [116.69, 23.39],
    };
    var convertData = function (data) {
      var res = [];
      for (var i = 0; i < data.length; i++) {
        var geoCoord = geoCoordMap[data[i].name];
        if (geoCoord) {
          res.push({
            name: data[i].name,
            value: geoCoord.concat(data[i].value),
          });
        }
      }
      return res;
    };
    console.log(convertData(data), "====convertData(data)");

    option = {
      title: {
        text: "地区用户音乐总合",
        left: "center",
        textStyle: {
          color: "#fff",
        },
      },
      tooltip: {
        trigger: "item",
        formatter: "{b}: {c}"
      },
      visualMap: {
        min: 0,
        max: 1000,
        text: ["高", "低"],
        realtime: false,
        calculable: true,
        inRange: {
          color: ["#4c60ff", "#293fff"],
        },
        textStyle: {
          color: "#fff",
        },
      },
      geo: {
        map: "china",
        label: {
          show: true,
          color: "#fff",
        },
        roam: false,
        itemStyle: {
          normal: {
            areaColor: "#4c60ff",
            borderColor: "#002097",
          },
          emphasis: {
            areaColor: "#293fff",
          },
        },
      },
      series: [
        {
          name: "音乐数量",
          type: "map",
          map: "china",
          geoIndex: 0,
          data: [
            { name: "北京", value: Math.floor(Math.random() * 1000) },
            { name: "天津", value: Math.floor(Math.random() * 1000) },
            { name: "河北", value: Math.floor(Math.random() * 1000) },
            { name: "山西", value: Math.floor(Math.random() * 1000) },
            { name: "内蒙古", value: Math.floor(Math.random() * 1000) },
            { name: "辽宁", value: Math.floor(Math.random() * 1000) },
            { name: "吉林", value: Math.floor(Math.random() * 1000) },
            { name: "黑龙江", value: Math.floor(Math.random() * 1000) },
            { name: "上海", value: Math.floor(Math.random() * 1000) },
            { name: "江苏", value: Math.floor(Math.random() * 1000) },
            { name: "浙江", value: Math.floor(Math.random() * 1000) },
            { name: "安徽", value: Math.floor(Math.random() * 1000) },
            { name: "福建", value: Math.floor(Math.random() * 1000) },
            { name: "江西", value: Math.floor(Math.random() * 1000) },
            { name: "山东", value: Math.floor(Math.random() * 1000) },
            { name: "河南", value: Math.floor(Math.random() * 1000) },
            { name: "湖北", value: Math.floor(Math.random() * 1000) },
            { name: "湖南", value: Math.floor(Math.random() * 1000) },
            { name: "广东", value: Math.floor(Math.random() * 1000) },
            { name: "广西", value: Math.floor(Math.random() * 1000) },
            { name: "海南", value: Math.floor(Math.random() * 1000) },
            { name: "重庆", value: Math.floor(Math.random() * 1000) },
            { name: "四川", value: Math.floor(Math.random() * 1000) },
            { name: "贵州", value: Math.floor(Math.random() * 1000) },
            { name: "云南", value: Math.floor(Math.random() * 1000) },
            { name: "西藏", value: Math.floor(Math.random() * 1000) },
            { name: "陕西", value: Math.floor(Math.random() * 1000) },
            { name: "甘肃", value: Math.floor(Math.random() * 1000) },
            { name: "青海", value: Math.floor(Math.random() * 1000) },
            { name: "宁夏", value: Math.floor(Math.random() * 1000) },
            { name: "新疆", value: Math.floor(Math.random() * 1000) },
            { name: "台湾", value: Math.floor(Math.random() * 1000) },
            { name: "香港", value: Math.floor(Math.random() * 1000) },
            { name: "澳门", value: Math.floor(Math.random() * 1000) },
          ],
          label: {
            show: true,
            color: "#fff",
          },
          itemStyle: {
            normal: {
              areaColor: "#4c60ff",
              borderColor: "#002097",
            },
            emphasis: {
              areaColor: "#293fff",
            },
          },
          selectedMode: "single",
        }
      ]
    };

    myChart.setOption(option);

    myChart.on("click", function (params) {
      console.log(params, "====params");
      if (params.name && params.seriesType === "map") {
        const provinceName = params.name;
        console.log("点击的省份：", provinceName);

        $.get(
            "https://geo.datav.aliyun.com/areas_v3/bound/" +
            getProvinceCode(provinceName) +
            "_full.json",
            function (response) {
              echarts.registerMap(provinceName, response);

              // 获取mock数据
              $.getJSON("./mock.json", function (mockData) {
                // 过滤出当前省份的数据
                const provinceData = mockData.filter((item) => {
                  // 处理不同格式的地区名称
                  if (provinceName === "北京" || provinceName === "天津" || provinceName === "重庆" || provinceName === "上海") {
                    return item.district === provinceName + "市";
                  }

                  // 处理自治区
                  if (provinceName === "内蒙古" || provinceName === "广西" || provinceName === "西藏" || provinceName === "宁夏" || provinceName === "新疆") {
                    return item.district.includes(provinceName + "自治区");
                  }

                  // 处理普通省份
                  return item.district.startsWith(provinceName + "省");
                });

                // 统计各城市的总preferenceCount
                const cityPreferenceCounts = {};
                provinceData.forEach((item) => {
                  // 提取城市名称
                  let cityName = "";
                  if (item.district.includes("市")) {
                    // 处理直辖市和普通城市
                    cityName = item.district.split("市")[0];
                    if (cityName.includes("省")) {
                      cityName = cityName.split("省")[1];
                    }
                  } else if (item.district.includes("自治州")) {
                    // 处理自治州
                    cityName = item.district.split("自治州")[0];
                    if (cityName.includes("省")) {
                      cityName = cityName.split("省")[1];
                    }
                  }

                  if (cityName) {
                    // 存储时不带"市"字
                    if (!cityPreferenceCounts[cityName]) {
                      cityPreferenceCounts[cityName] = 0;
                    }
                    cityPreferenceCounts[cityName] += item.preferenceCount;
                  }
                });

                // 添加调试日志
                console.log('地图数据:', response.features.map(f => ({
                  name: f.properties.name,
                  center: f.properties.center
                })));
                console.log('城市数据:', cityPreferenceCounts);

                // 转换为地图所需的数据格式
                const mapData = Object.entries(cityPreferenceCounts).map(
                    ([city, value]) => ({
                      name: city + "市",
                      value: value,
                    })
                );
                console.log(mapData, "======mapData");

                // 更新配置
                option = {
                  title: {
                    text: provinceName + "音乐偏好分布",
                    left: "center",
                    textStyle: {
                      color: "#fff",
                    },
                  },
                  tooltip: {
                    trigger: "item",
                    formatter: function(params) {
                      if (params.value) {
                        return `${params.name}: ${params.value}`;
                      }
                      return `${params.name}: 暂无数据`;
                    },
                  },
                  visualMap: {
                    min: 0,
                    max: Math.max(...mapData.map((item) => item.value)) || 1000,
                    text: ["高", "低"],
                    realtime: false,
                    calculable: true,
                    inRange: {
                      color: ["#4c60ff", "#293fff"],
                    },
                    textStyle: {
                      color: "#fff",
                    },
                  },
                  geo: {
                    map: provinceName,
                    label: {
                      show: true,
                      color: "#fff",
                    },
                    roam: false,
                    itemStyle: {
                      normal: {
                        areaColor: "#4c60ff",
                        borderColor: "#002097",
                      },
                      emphasis: {
                        areaColor: "#293fff",
                      },
                    },
                  },
                  series: [
                    {
                      name: "音乐偏好",
                      type: "map",
                      map: provinceName,
                      geoIndex: 0,
                      data: mapData,
                      label: {
                        show: true,
                        color: "#fff",
                      },
                      itemStyle: {
                        normal: {
                          areaColor: "#4c60ff",
                          borderColor: "#002097",
                        },
                        emphasis: {
                          areaColor: "#293fff",
                        },
                      }
                    },
                    {
                      name: "音乐偏好标记",
                      type: "scatter",
                      coordinateSystem: 'geo',
                      symbol: 'circle',
                      symbolSize: function(val) {
                        return val[2] / 20 + 15;
                      },
                      label: {
                        show: true,
                        position: 'inside',
                        formatter: function(params) {
                          return params.value[2];
                        },
                        color: '#fff',
                        fontSize: 12
                      },
                      itemStyle: {
                        color: '#293fff',
                        borderColor: '#fff',
                        borderWidth: 2,
                        shadowBlur: 10,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                      },
                      emphasis: {
                        scale: true,
                        itemStyle: {
                          borderColor: '#fff',
                          borderWidth: 2
                        }
                      },
                      data: response.features
                          .filter(feature => {
                            const cityName = feature.properties.name.replace('市', '');
                            return cityPreferenceCounts[cityName] > 0;
                          })
                          .map(feature => {
                            const cityName = feature.properties.name.replace('市', '');
                            const value = cityPreferenceCounts[cityName];
                            return {
                              name: feature.properties.name,
                              value: [
                                feature.properties.center[0],
                                feature.properties.center[1],
                                value
                              ]
                            };
                          })
                    }
                  ]
                };

                myChart.setOption(option, true);
              });

              // 添加返回按钮
              if (!$("#backToChina").length) {
                $("<button>")
                    .attr("id", "backToChina")
                    .text("返回全国地图")
                    .css({
                      position: "absolute",
                      top: "10px",
                      left: "30%",
                      "z-index": 100,
                      padding: "5px 10px",
                      background: "#4c60ff",
                      color: "#fff",
                      border: "none",
                      "border-radius": "4px",
                      cursor: "pointer",
                    })
                    .appendTo("#map_1")
                    .on("click", function () {
                      myChart.setOption(originalOption, true);
                      $(this).remove();
                    });
              }
            }
        );
      }
    });

    // 保存原始配置用于返回
    const originalOption = JSON.parse(JSON.stringify(option));

    // 添加省份代码转换函数
    function getProvinceCode(provinceName) {
      const provinceMap = {
        北京: "110000",
        天津: "120000",
        河北: "130000",
        山西: "140000",
        内蒙古: "150000",
        辽宁: "210000",
        吉林: "220000",
        黑龙江: "230000",
        上海: "310000",
        江苏: "320000",
        浙江: "330000",
        安徽: "340000",
        福建: "350000",
        江西: "360000",
        山东: "370000",
        河南: "410000",
        湖北: "420000",
        湖南: "430000",
        广东: "440000",
        广西: "450000",
        海南: "460000",
        重庆: "500000",
        四川: "510000",
        贵州: "520000",
        云南: "530000",
        西藏: "540000",
        陕西: "610000",
        甘肃: "620000",
        青海: "630000",
        宁夏: "640000",
        新疆: "650000",
      };
      return provinceMap[provinceName] || "";
    }

    window.addEventListener("resize", function () {
      myChart.resize();
    });
  }
});
