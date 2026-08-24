$(document).ready(function () {
    // 初始化ECharts实例
    var charts2 = echarts.init(document.getElementById('charts2'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            formatter: function (params) {
                return params[0].name + '<br/>' + params[0].seriesName + ': ' + params[0].value;
            },
            textStyle: { fontSize: 14, color: '#fff' } // 提示框字体大小和颜色
        },
        legend: {
            data: ['偏好数量'],
            top: '5%',
            left: 'center',
            itemWidth: 12,
            itemHeight: 8,
            itemGap: 15,
            textStyle: { color: '#ffffff', fontSize: 14 }, // 增大图例文字大小，提高可读性
            selectedMode: false // 禁用图例点击选择功能，减少干扰
        },
        toolbox: {
            show: false
        },
        grid: {
            left: '6%',
            right: '6%',
            bottom: '12%',
            top: '18%',
            containLabel: true
        },
        xAxis: [
            {
                type: 'category',
                data: [],
                axisLine: { lineStyle: { color: '#e0e0e0' } }, // 更浅的x轴线色
                axisLabel: {
                    color: '#ffffff',
                    interval: 0,
                    rotate: 45,
                    margin: 10,
                    fontSize: 12 // 调整标签字体大小
                },
                axisTick: { show: false }
            }
        ],
        yAxis: [
            {
                type: 'value',
                boundaryGap: [0, 0.01],
                axisLine: { lineStyle: { color: '#e0e0e0' } }, // 更浅的y轴线色
                axisLabel: { color: '#ffffff', fontSize: 12 }, // 调整标签字体大小
                splitLine: { lineStyle: { color: ['#f0f0f0'] } }, // 更淡的分割线色
                axisTick: { show: false }
            }
        ],
        series: [
            {
                name: '偏好数量',
                type: 'line',
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {
                    normal: {
                        color: '#1890ff', // 使用更深的主题色
                        borderColor: '#fff',
                        borderWidth: 2 // 给数据点添加边框，增强立体感
                    }
                },
                lineStyle: {
                    normal: {
                        width: 2, // 加粗线条，使其更为显眼
                        shadowColor: 'rgba(0, 0, 0, 0.1)', // 添加轻微阴影，营造浮雕效果
                        shadowBlur: 10
                    }
                },
                smooth: true,
                areaStyle: {
                    normal: {
                        opacity: 0.3, // 稍微增加透明度
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                            offset: 0,
                            color: '#a6d8ff'
                        }, {
                            offset: 1,
                            color: '#ffffff'
                        }])
                    }
                },
                emphasis: {
                    lineStyle: {
                        width: 3 // 鼠标悬停时加粗线条
                    }
                },
                data: []
            }
        ],
        animationEasing: 'cubicInOut', // 使用更平滑的缓动函数
        animationDuration: 1200 // 稍微延长动画时间，使得变化更自然
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicTrends/getVipMusicPreference")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                let vipLevelsAndTypes = [];
                let preferenceCounts = [];

                response.data.forEach(item => {
                    vipLevelsAndTypes.push(`VIP${item.viplevel}\n${item.favoriteType}`);
                    preferenceCounts.push(item.preferenceCount);
                });

                option.xAxis[0].data = vipLevelsAndTypes;
                option.series[0].data = preferenceCounts;

                charts2.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        charts2.resize();
    });

    // 立即调整一次图表大小以确保适应容器高度
    charts2.resize();
});

$(document).ready(function () {
    // 初始化ECharts实例
    var charts3 = echarts.init(document.getElementById('charts3')); // 更改图表实例名为charts3

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            backgroundColor: '#000', // 提示框背景色改为深色以确保白色文字清晰可见
            borderColor: '#000', // 提示框边框颜色
            textStyle: { color: '#fff' } // 提示框文本颜色改为白色
        },
        legend: {
            data: [], // 类别标签将在数据加载时动态填充
            top: '5%',
            left: 'center',
            itemWidth: 6, // 进一步缩小图例图标宽度
            itemHeight: 4, // 进一步缩小图例图标高度
            itemGap: 10, // 减少图例项之间的间距
            textStyle: { color: '#fff', fontSize: 10 }, // 图例文字颜色改为白色并缩小字体大小
            selectedMode: false
        },
        grid: {
            backgroundColor: '#000', // 网格背景色改为黑色以匹配整体风格
            containLabel: true,
            left: '6%',
            right: '6%',
            bottom: '12%',
            top: '18%'
        }, // 网格背景色及位置设置
        xAxis: {
            type: 'category',
            data: [],
            axisLine: { lineStyle: { color: '#fff' } }, // X轴线颜色改为白色
            axisTick: { show: false }, // 隐藏刻度线
            axisLabel: { color: '#fff', rotate: 45, fontSize: 12 } // 标签颜色改为白色
        },
        yAxis: {
            type: 'value',
            name: '播放次数',
            nameTextStyle: { color: '#fff' }, // y轴名称颜色改为白色
            axisLine: { lineStyle: { color: '#fff' } }, // Y轴线颜色改为白色
            axisTick: { show: false }, // 隐藏刻度线
            axisLabel: { color: '#fff', fontSize: 12 }, // 标签颜色改为白色
            splitLine: { lineStyle: { color: ['#444'] } } // 分割线颜色改为较暗的颜色
        },
        dataZoom: [{
            type: 'slider', // 滑动条数据缩放组件
            xAxisIndex: [0],
            height: 10, // 缩小滑动条高度
            realtime: true, // 实现实时更新
            filterMode: 'filter', // 数据过滤方式
            start: 0, // 默认显示从第一个点开始
            end: 50, // 默认显示到第50个点结束，可以根据实际需要调整
            handleSize: '80%', // 缩小滑块大小
            moveHandleIcon: false, // 禁用移动手柄图标绘制
            handleStyle: { color: '#fff', shadowBlur: 3, shadowColor: 'rgba(0, 0, 0, 0.6)' }
        }, {
            type: 'inside', // 内置型数据区域缩放组件，默认开启。
            xAxisIndex: [0],
            realtime: true // 内置缩放也实现实时更新
        }],
        series: [],
        animation: false, // 关闭动画以提高性能
        animationDuration: 0 // 如果有动画，则将其持续时间设为0
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicTrends/getDailyMusicTrend") // 更新为新的链接
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                let dates = [];
                let categories = new Set();
                let categoryData = {};

                response.data.forEach(item => {
                    if (!dates.includes(item.creationDate)) {
                        dates.push(item.creationDate);
                    }
                    categories.add(item.category);
                    if (!categoryData[item.category]) {
                        categoryData[item.category] = [];
                    }
                    categoryData[item.category].push(item.totalPlayCount);
                });

                option.xAxis.data = dates;
                option.legend.data = Array.from(categories);

                option.series = Array.from(categories).map(category => ({
                    name: category,
                    type: 'bar',
                    stack: '总量', // 使用堆叠效果
                    itemStyle: {
                        color: function(params) {
                            var colors = ['#7448a3', '#2fa6be', '#EEB4B4', '#3C8080', '#00BFFF', '#FF4500'];
                            return colors[params.seriesIndex % colors.length];
                        }
                    },
                    data: categoryData[category]
                }));

                // 应用更新后的配置到图表
                charts3.setOption(option);

                // 自适应调整dataZoom的end值以确保所有数据可见
                var totalDates = dates.length;
                if (totalDates > 0) {
                    var visiblePercentage = Math.min(50, 100 * 50 / totalDates); // 保证至少有50个数据点可见
                    option.dataZoom[0].end = visiblePercentage;
                    charts3.setOption(option);
                }
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        charts3.resize(); // 使用更新后的图表实例名
    });

    // 立即调整一次图表大小以确保适应容器高度
    charts3.resize(); // 使用更新后的图表实例名
});


$(document).ready(function () {
    // 初始化ECharts实例
    var charts4 = echarts.init(document.getElementById('charts4'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            backgroundColor: '#000', // 提示框背景色改为深色以确保白色文字清晰可见
            borderColor: '#000', // 提示框边框颜色
            textStyle: { color: '#fff' } // 提示框文本颜色改为白色
        },
        legend: {
            data: [], // 类别标签将在数据加载时动态填充
            top: '5%',
            left: 'center',
            itemWidth: 6, // 进一步缩小图例图标宽度
            itemHeight: 4, // 进一步缩小图例图标高度
            itemGap: 10, // 减少图例项之间的间距
            textStyle: { color: '#fff', fontSize: 10 }, // 图例文字颜色改为白色并缩小字体大小
            selectedMode: false
        },
        grid: {
            backgroundColor: '#000', // 网格背景色改为黑色以匹配整体风格
            containLabel: true,
            left: '15%', // 调整左边距以适应y轴标签
            right: '6%',
            bottom: '20%', // 增加底部空间以适应dataZoom
            top: '18%'
        },
        xAxis: {
            type: 'value', // X轴为数值轴
            name: '播放次数 (万)',
            axisLine: { lineStyle: { color: '#fff' } }, // X轴线颜色改为白色
            axisTick: { show: false }, // 隐藏刻度线
            axisLabel: { color: '#fff', fontSize: 12 } // 标签颜色改为白色
        },
        yAxis: {
            type: 'category', // Y轴为分类轴
            data: [], // 类别数据将在数据加载时动态填充
            axisLine: { lineStyle: { color: '#fff' } }, // Y轴线颜色改为白色
            axisTick: { show: false }, // 隐藏刻度线
            axisLabel: { color: '#fff', fontSize: 12 }, // 标签颜色改为白色
            inverse: true // 倒置y轴，使得条形图从顶部开始绘制
        },
        dataZoom: [{
            type: 'slider', // 滑动条数据缩放组件
            yAxisIndex: [0],
            height: 100, // 增大滑动条高度
            realtime: true, // 实现实时更新
            filterMode: 'filter', // 数据过滤方式
            start: 0, // 默认显示从第一个点开始
            end: 40, // 初始显示40%的数据（即8条数据，20条的40%）
            handleSize: '10%', // 增大滑块大小
            moveHandleIcon: false, // 禁用移动手柄图标绘制
            handleStyle: {
                color: '#fff',
                shadowBlur: 5, // 增加阴影模糊效果
                shadowColor: 'rgba(0, 0, 0, 0.6)',

                borderColor: '#ccc' // 边框颜色
            }
        }, {
            type: 'inside', // 内置型数据区域缩放组件，默认开启。
            yAxisIndex: [0],
            realtime: true // 内置缩放也实现实时更新
        }],
        series: [{
            name: '播放次数',
            type: 'bar',
            barWidth: '60%',
            itemStyle: {
                color: function(params) {
                    var colors = ['#8470FF', '#282a86', '#EEB4B4', '#3C8080', '#00BFFF', '#FF4500'];
                    return colors[params.dataIndex % colors.length];
                }
            },
            data: []
        }],
        animation: false, // 关闭动画以提高性能
        animationDuration: 0 // 如果有动画，则将其持续时间设为0
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicTrends/getPopularPlaylistsTop20") // 更新为新的链接
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                // 准备图表所需的数据结构
                let playCounts = response.data.map(item => ({
                    name: item.category,
                    value: item.playCount / 10000 // 将播放次数转换为更易读的格式（例如：万）
                }));

                // 更新Y轴和series数据
                option.yAxis.data = playCounts.map(item => item.name);
                option.series[0].data = playCounts.map(item => item.value);

                // 设置dataZoom的start和end值以确保初始显示40%的数据（即8条数据）
                option.dataZoom[0].start = 0;
                option.dataZoom[0].end = 40; // 40%对应8条数据（20 * 0.4 = 8）

                // 应用更新后的配置到图表
                charts4.setOption(option, true); // 使用true参数强制刷新图表
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        charts4.resize();
    });

    // 立即调整一次图表大小以确保适应容器高度
    charts4.resize();
});


$(document).ready(function () {
    // 初始化ECharts实例
    var charts5 = echarts.init(document.getElementById('charts5'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            formatter: function (params) {
                let tooltipText = params[0].name + '<br/>';
                params.forEach(param => {
                    tooltipText += `${param.seriesName}: ${param.value}<br/>`;
                });
                return tooltipText;
            },
            textStyle: { fontSize: 14, color: '#fff' }
        },
        legend: {
            data: ['平均播放次数', '平均收藏次数', '平均转发次数', '平均评论次数'],
            top: '1%',
            left: 'left',
            itemWidth: 8,
            itemHeight: 5,
            itemGap: 15,
            textStyle: { color: '#ffffff', fontSize: 14 },
            selectedMode: false
        },
        toolbox: {
            show: false
        },
        grid: {
            left: '6%',
            right: '6%',
            bottom: '25%',
            top: '18%',
            containLabel: true
        },
        xAxis: [
            {
                type: 'category',
                data: [],
                axisLine: { lineStyle: { color: '#e0e0e0' } },
                axisLabel: {
                    color: '#ffffff',
                    interval: 0,
                    rotate: 45,
                    margin: 10,
                    fontSize: 12
                },
                axisTick: { show: false }
            }
        ],
        yAxis: [
            {
                type: 'value',
                boundaryGap: [0, 0.01],
                axisLine: { lineStyle: { color: '#e0e0e0' } },
                axisLabel: { color: '#ffffff', fontSize: 12 },
                splitLine: { lineStyle: { color: ['#f0f0f0'] } },
                axisTick: { show: false }
            }
        ],
        series: [
            {
                name: '平均播放次数',
                type: 'bar',
                stack: '总量',
                barWidth: '40%', // 减小柱子宽度以增加柱子密度
                barCategoryGap: '50%', // 减小类目间的间距
                itemStyle: { color: '#4d84f2' },
                data: []
            },
            {
                name: '平均收藏次数',
                type: 'bar',
                stack: '总量',
                barWidth: '30%',
                itemStyle: { color: '#2dab9f' },
                data: []
            },
            {
                name: '平均转发次数',
                type: 'bar',
                stack: '总量',
                barWidth: '30%',
                itemStyle: { color: '#31d562' },
                data: []
            },
            {
                name: '平均评论次数',
                type: 'bar',
                stack: '总量',
                barWidth: '30%',
                itemStyle: { color: '#b556b2' },
                data: []
            }
        ],
        dataZoom: [{
            type: 'slider',
            start: 0,
            end: 50,// 初始设置为显示所有数据，后续会根据实际情况调整
            height: 15, // 设置滑动条的高度为15px
            bottom: '10%' // 将滑动条置于图表底部上方5%
        }, {
            type: 'inside'
        }],
        animationEasing: 'cubicInOut',
        animationDuration: 1200
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicTrends/getPlaylistInteractionTop20")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                let playlistLengths = [];
                let avgPlayCounts = [];
                let avgFavoriteCounts = [];
                let avgForwardCounts = [];
                let avgCommentCounts = [];

                response.data.forEach(item => {
                    playlistLengths.push(` ${item.playlistLength}`);
                    avgPlayCounts.push(item.avgPlayCount);
                    avgFavoriteCounts.push(item.avgFavoriteCount);
                    avgForwardCounts.push(item.avgForwardCount);
                    avgCommentCounts.push(item.avgCommentCount);
                });

                option.xAxis[0].data = playlistLengths;
                option.series[0].data = avgPlayCounts;
                option.series[1].data = avgFavoriteCounts;
                option.series[2].data = avgForwardCounts;
                option.series[3].data = avgCommentCounts;

                // 确保一次只显示五条数据
                var totalData = playlistLengths.length;
                if (totalData > 5) {
                    option.dataZoom[0].start = 0;
                    option.dataZoom[0].end = (5 / totalData) * 100;
                } else {
                    option.dataZoom[0].start = 0;
                    option.dataZoom[0].end = 100;
                }

                charts5.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        charts5.resize();
    });

    // 立即调整一次图表大小以确保适应容器高度
    charts5.resize();
});

$(document).ready(function () {
    // 初始化ECharts实例
    var charts1 = echarts.init(document.getElementById('charts1'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'item'
        },
        legend: {
            data: ['类别数量'],
            top: '5%',
            left: 'left',
            itemWidth: 8, // 减小图例图标宽度
            itemHeight: 6, // 减小图例图标高度
            itemGap: 10, // 减小图例项间距
            textStyle: { color: '#ffffff', fontSize: 12 } // 减小图例文字大小
        },
        radar: {
            indicator: [],
            center: ['50%', '50%'],
            radius: '60%', // 缩小雷达图半径比例
            startAngle: 90,
            splitNumber: 5,
            shape: 'circle',
            name: {
                formatter: '{value}',
                textStyle: {
                    color: '#fff',
                    backgroundColor: '#3753c3',
                    borderRadius: 3,
                    padding: [2, 3] // 减小背景填充
                }
            },
            splitArea: {
                areaStyle: {
                    color: ['rgba(250,250,250,0.2)', 'rgba(200,200,200,0.2)', 'rgba(150,150,150,0.2)', 'rgba(100,100,100,0.2)', 'rgba(50,50,50,0.2)', 'rgba(0,0,0,0.2)']
                }
            },
            axisLine: {
                lineStyle: {
                    color: 'rgb(255,255,255)'
                }
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(124,62,62,0.1)'
                }
            }
        },
        series: [{
            type: 'radar',
            symbolSize: 4, // 减小数据点大小
            areaStyle: { opacity: 0.1 },
            itemStyle: {
                color: function(params) {
                    var colorList = ['#1890ff', '#ff7a00', '#2fc25b', '#facc14', '#223273', '#bb2124', '#34bfa3'];
                    return colorList[params.dataIndex % colorList.length];
                }
            },
            data: [
                {
                    value: [],
                    name: '类别数量'
                }
            ]
        }],
        toolbox: {
            show: false
        },
        animationEasing: 'cubicInOut',
        animationDuration: 1200
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicTrends/getCategoryCounts")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                let categories = [];
                let counts = [];
                let maxCount = Math.max(...response.data.map(item => item.count));

                // 填充indicator和data
                response.data.forEach(item => {
                    categories.push({ name: item.category, max: maxCount });
                    counts.push(item.count);
                });

                option.radar.indicator = categories;
                option.series[0].data[0].value = counts;

                charts1.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        charts1.resize();
    });

    // 立即调整一次图表大小以确保适应容器高度
    charts1.resize();
});

$(document).ready(function () {
    // 初始化ECharts实例
    var charts7 = echarts.init(document.getElementById('charts7'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' }
        },
        legend: {
            data: [],
            top: 'top',
            textStyle: {
                color: '#fff'  // 图例文字颜色设置为白色
            }
        },
        xAxis: {
            type: 'category',
            data: [],
            name: '音乐类型',
            axisLine: {       // 横坐标轴线样式设置
                lineStyle: {
                    color: '#fff'  // 横坐标轴线颜色设置为白色
                }
            },
            axisLabel: {      // 横坐标轴刻度标签样式设置
                color: '#fff'  // 横坐标轴刻度标签颜色设置为白色
            }
        },
        yAxis: [
            {
                type: 'value',
                name: '偏好计数',
                axisLine: {       // 纵坐标轴线样式设置
                    lineStyle: {
                        color: '#fff'  // 纵坐标轴线颜色设置为白色
                    }
                },
                axisLabel: {      // 纵坐标轴刻度标签样式设置
                    color: '#fff'  // 纵坐标轴刻度标签颜色设置为白色
                }
            },
            {
                type: 'value',
                name: '平均偏好计数',
                position: 'right',
                axisLine: {       // 纵坐标轴线样式设置
                    lineStyle: {
                        color: '#fff'  // 纵坐标轴线颜色设置为白色
                    }
                },
                axisLabel: {      // 纵坐标轴刻度标签样式设置
                    color: '#fff'  // 横坐标轴刻度标签颜色设置为白色
                }
            }
        ],
        series: []
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicTrends/getFavoriteTypeByAge")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                let favoriteTypes = Array.from(new Set(response.data.map(item => item.favoriteType)));
                let sexes = Array.from(new Set(response.data.map(item => item.sex))).sort();

                // 更新x轴数据为音乐类型
                option.xAxis.data = favoriteTypes;

                // 清空legend和series中的data
                option.legend.data = [];
                option.series = [];

                // 根据不同的性别填充series
                sexes.forEach((sex, index) => {
                    let counts = favoriteTypes.map(type =>
                        response.data.find(item => item.sex === sex && item.favoriteType === type)?.preferenceCount || 0
                    );

                    option.legend.data.push(`性别 ${sex}`); // 假设0, 1, 2 分别代表不同的性别
                    option.series.push({
                        name: `性别 ${sex}`,
                        type: 'bar',
                        emphasis: { focus: 'series' },
                        data: counts
                    });
                });

                // 计算每种音乐类型的平均偏好计数并添加到series
                let avgCounts = favoriteTypes.map(type => {
                    let total = response.data.filter(item => item.favoriteType === type)
                        .reduce((sum, item) => sum + item.preferenceCount, 0);
                    return total / sexes.length || 0;
                });

                option.legend.data.push('平均偏好计数');
                option.series.push({
                    name: '平均偏好计数',
                    type: 'line',
                    yAxisIndex: 1,
                    symbol: 'circle', // 可选：定义折线图点的形状
                    symbolSize: 8,    // 可选：定义折线图点的大小
                    emphasis: { focus: 'series' },
                    data: avgCounts
                });

                // 更新图表配置
                charts7.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        charts7.resize();
    });

    // 立即调整一次图表大小以确保适应容器高度
    charts7.resize();
});
