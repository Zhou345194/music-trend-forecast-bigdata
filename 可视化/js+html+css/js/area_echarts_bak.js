$(function () {
  map()
  function map() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.getElementById('map_1'))
    var data = [
      { name: '海门', value: 69 },
      { name: '鄂尔多斯', value: 12 },
      { name: '招远', value: 12 },
      { name: '舟山', value: 12 },
      { name: '齐齐哈尔', value: 14 },
      { name: '盐城', value: 15 },
      { name: '赤峰', value: 16 },
      { name: '青岛', value: 18 },

      { name: '莱州', value: 32 },
      { name: '湖州', value: 32 },
      { name: '汕头', value: 32 },
      { name: '昆山', value: 33 },
      { name: '宁波', value: 33 },
      { name: '湛江', value: 33 },

      { name: '宿迁', value: 43 },
      { name: '咸阳', value: 43 },
      { name: '铜川', value: 44 },
      { name: '平度', value: 44 },
      { name: '佛山', value: 44 },
      { name: '海口', value: 44 },
      { name: '江门', value: 45 },
      { name: '章丘', value: 45 },
      { name: '肇庆', value: 46 },
      { name: '大连', value: 47 },
      { name: '临汾', value: 47 },

    ]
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

    }
    var convertData = function (data) {
      var res = []
      for (var i = 0; i < data.length; i++) {
        var geoCoord = geoCoordMap[data[i].name]
        if (geoCoord) {
          res.push({
            name: data[i].name,
            value: geoCoord.concat(data[i].value)
          })
        }
      }
      return res
    }

    option = {
      // backgroundColor: '#404a59',
      title: {
        text: '地区展示',
        sublink: '',
        left: 'center',
        textStyle: {
          color: '#fff'
        }
      },
      tooltip: {
        trigger: 'item',
        formatter: function (params) {
          if (typeof params.value[2] == 'undefined') {
            return params.name + ' : ' + params.value
          } else {
            return params.name + ' : ' + params.value[2]
          }
        }
      },

      geo: {
        map: 'china',
        label: {
          emphasis: {
            show: false
          }
        },
        roam: false, //禁止其放大缩小
        itemStyle: {
          normal: {
            areaColor: '#4c60ff',
            borderColor: '#002097'
          },
          emphasis: {
            areaColor: '#293fff'
          }
        }
      },
      series: [
        {
          name: '消费金额',
          type: 'scatter',
          coordinateSystem: 'geo',
          data: convertData(data),
          symbolSize: function (val) {
            return val[2] / 15
          },
          label: {
            normal: {
              formatter: '{b}',
              position: 'right',
              show: false
            },
            emphasis: {
              show: true
            }
          },
          itemStyle: {
            normal: {
              color: '#ffeb7b'
            }
          }
        }

        /**
		,
        {
            name: 'Top 5',
            type: 'effectScatter',
            coordinateSystem: 'geo',
            data: convertData(data.sort(function (a, b) {
                return b.value - a.value;
            }).slice(0, 6)),
            symbolSize: function (val) {
                return val[2] / 20;
            },
            showEffectOn: 'render',
            rippleEffect: {
                brushType: 'stroke'
            },
            hoverAnimation: true,
            label: {
                normal: {
                    formatter: '{b}',
                    position: 'right',
                    show: true
                }
            },
            itemStyle: {
                normal: {
                    color: '#ffd800',
                    shadowBlur: 10,
                    shadowColor: 'rgba(0,0,0,.3)'
                }
            },
            zlevel: 1
        }
		**/
      ]
    }

    myChart.setOption(option)
    window.addEventListener('resize', function () {
      myChart.resize()
    })
  }
})
