$(document).ready(function () {
    // 初始化ECharts实例
    var echart7 = echarts.init(document.getElementById('echart7'));

    // 设置初始选项
    var option = {


        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            backgroundColor: '#FFFFFF', // 提示框背景色
            borderColor: '#CCCCCC', // 提示框边框颜色
            textStyle: {
                color: '#000000' // 提示框文本颜色
            }
        },

        grid: {
            backgroundColor: '#FFFFFF', // 网格背景色
            containLabel: true
        },

        xAxis: {
            type: 'category',
            data: [],
            axisLine: { lineStyle: { color: '#FFFFFF' } }, // 坐标轴线颜色
            axisTick: { lineStyle: { color: '#FFFFFF' } }, // 刻度线颜色
            axisLabel: { color: '#FFFFFF' } // 标签颜色
        },

        yAxis: {
            type: 'value',
            name: '歌单数量',
            nameTextStyle: { color: '#FFFFFF' }, // y轴名称颜色
            axisLine: { lineStyle: { color: '#FFFFFF' } }, // 坐标轴线颜色
            axisTick: { lineStyle: { color: '#FFFFFF' } }, // 刻度线颜色
            axisLabel: { color: '#FFFFFF' }, // 标签颜色
            splitLine: { lineStyle: { color: '#EEEEEE' } } // 分割线颜色
        },

        series: [{
            name: '歌单数量',
            type: 'bar',
            itemStyle: {
                color: function(params) {
                    // 定义六种颜色数组
                    var colors = ['#8470FF', '#FF8C00', '#EEB4B4', '#3C8080', '#00BFFF', '#FF4500'];
                    return colors[params.dataIndex % colors.length];
                }
            },
            data: []
        }]
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicList/getPlaylistCreationDateDistribution")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                // 直接从响应中获取年份和对应的歌单数量
                let years = response.data.map(item => item.year);
                let counts = response.data.map(item => item.totalPlaylists);

                // 更新图表配置
                option.xAxis.data = years;
                option.series[0].data = counts;

                // 应用更新后的配置到图表
                echart7.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echart7.resize();
    });
});

$(document).ready(function () {
    // 初始化ECharts实例
    var echart6 = echarts.init(document.getElementById('echart6'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            backgroundColor: '#FFFFFF', // 提示框背景色
            borderColor: '#ffffff', // 提示框边框颜色
            textStyle: { color: '#000000' } // 提示框文本颜色
        },
        grid: { backgroundColor: '#FFFFFF', containLabel: true }, // 网格背景色
        xAxis: {
            type: 'category',
            data: [],
            axisLine: { lineStyle: { color: '#ffffff' } }, // 坐标轴线颜色
            axisTick: { lineStyle: { color: '#ffffff' } }, // 刻度线颜色
            axisLabel: { color: '#ffffff' } // 标签颜色
        },
        yAxis: {
            type: 'value',
            name: '歌单数量',
            nameTextStyle: { color: '#ffffff' }, // y轴名称颜色
            axisLine: { lineStyle: { color: '#ffffff' } }, // 坐标轴线颜色
            axisTick: { lineStyle: { color: '#ffffff' } }, // 刻度线颜色
            axisLabel: { color: '#ffffff' }, // 标签颜色
            splitLine: { lineStyle: { color: '#EEEEEE' } } // 分割线颜色
        },
        series: [{
            name: '歌单数量',
            type: 'bar',
            itemStyle: {
                color: function(params) {
                    var colors = ['#8470FF', '#FF8C00', '#EEB4B4', '#3C8080', '#00BFFF', '#FF4500'];
                    return colors[params.dataIndex % colors.length];
                }
            },
            data: []
        }]
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicList/getTop10PlaylistLengths")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                // 直接从响应中获取播放列表长度和对应的歌单数量
                let playlistLengths = response.data.map(item => `时长: ${item.playlistLength}秒`);
                let counts = response.data.map(item => item.playlistCount);

                // 更新图表配置
                option.xAxis.data = playlistLengths;
                option.series[0].data = counts;

                // 应用更新后的配置到图表
                echart6.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echart6.resize();
    });
});


$(document).ready(function () {
    // 初始化ECharts实例并设置初始选项
    var echart5 = echarts.init(document.getElementById('echart5'));
    var option = {
        tooltip: {
            trigger: 'axis',
            formatter: params =>
                `${params[0].axisValueLabel}<br/>` +
                params.map(param => `${param.seriesName}: ${param.value.toFixed(2)}`).join('<br/>'),
            backgroundColor: '#FFFFFF',
            borderColor: '#ffffff',
            textStyle: { color: '#000000' }
        },
        legend: {
            data: ['平均播放量', '平均收藏量', '平均转发量', '平均评论量'],
            textStyle: { color: '#FFFFFF' }
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            axisLabel: { color: '#FFFFFF' },
            splitLine: { lineStyle: { color: ['#FAFAFA'] } }
        },
        yAxis: [
            {
                type: 'value',
                name: '平均播放量',
                position: 'left',
                splitLine: { lineStyle: { color: ['#FAFAFA'] } },
                axisLabel: { color: '#FFFFFF' },
                nameTextStyle: { color: '#FFFFFF' }
            },
            {
                type: 'value',
                name: '其他互动指标',
                position: 'right',
                splitLine: { lineStyle: { color: ['#FAFAFA'] } },
                axisLabel: { color: '#FFFFFF' },
                nameTextStyle: { color: '#FFFFFF' }
            }
        ],
        series: [
            { name: '平均播放量', type: 'line', yAxisIndex: 0, data: [] },
            { name: '平均收藏量', type: 'line', yAxisIndex: 1, data: [] },
            { name: '平均转发量', type: 'line', yAxisIndex: 1, data: [] },
            { name: '平均评论量', type: 'line', yAxisIndex: 1, data: [] }
        ]
    };

    // 应用初始配置
    echart5.setOption(option);

    // 更新图表数据
    function updateChart(data) {
        const years = data.map(item => item.year);
        const metrics = ['avgPlayCount', 'avgFavoriteCount', 'avgForwardCount', 'avgCommentCount'];
        const updatedData = metrics.map(metric => data.map(item => item[metric]));

        option.xAxis.data = years;
        option.series.forEach((series, index) => series.data = updatedData[index]);
        echart5.setOption(option);
    }

    // 获取数据并更新图表
    function fetchData() {
        $.get("http://localhost:8089/getMusicList/getYearlyInteractionsDecimal")
            .done(response => response.code === 1 && Array.isArray(response.data) ? updateChart(response.data) : console.error('Invalid response:', response))
            .fail((jqXHR, textStatus, errorThrown) => console.error('Error fetching data:', textStatus, errorThrown));
    }

    // 首次加载时更新图表
    fetchData();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', () => echart5.resize());
});


$(document).ready(function () {
    // 初始化ECharts实例
    var echart2 = echarts.init(document.getElementById('echart2'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'item',
        },
        radar: {
            indicator: [], // 指标数组，从数据中动态填充
            shape: 'circle',
            center: ['50%', '50%'],
            radius: '80%',
            splitNumber: 5,
            axisLine: { lineStyle: { color: '#FFFFFF' } }, // 坐标轴线颜色
            splitLine: { lineStyle: { color: '#EEEEEE' } }, // 分割线颜色
            splitArea: {
                areaStyle: {
                    // 改变分割区域的颜色
                    color: ['#E6F7FF', '#F0F9EB', '#FFF3F3', '#FDF5E6', '#E6FFE6'], // 新的分割区域颜色
                    shadowColor: 'rgba(0, 0, 0, 0.1)', // 可选：添加轻微阴影效果
                    shadowBlur: 10 // 可选：阴影模糊程度
                }
            }
        },
        series: [{
            name: '类别播放总量',
            type: 'radar',
            itemStyle: {
                color: function(params) {
                    // 定义六种颜色数组
                    var colors = ['#8470FF', '#FF8C00', '#EEB4B4', '#3C8080', '#00BFFF', '#FF4500'];
                    return colors[params.dataIndex % colors.length];
                }
            },
            data: []
        }]
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicList/getCategoryTotalPlayCounts")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                // 动态设置指标和数据
                let categories = response.data.map(item => item.category);
                let playCounts = response.data.map(item => ({ value: item.totalPlayCount, name: item.category }));

                // 更新图表配置
                option.radar.indicator = categories.map(category => ({ name: category, max: getMaxValue(playCounts) }));
                option.series[0].data = [{ value: playCounts.map(pc => pc.value), name: '类别播放总量' }];

                // 应用更新后的配置到图表
                echart2.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 获取最大值用于设定雷达图的最大刻度
    function getMaxValue(data) {
        return Math.max(...data.map(item => item.value));
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echart2.resize();
    });
});


$(document).ready(function () {

    var echart3 = echarts.init(document.getElementById('echart3'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'item',
        },
        radar: {
            indicator: [], // 指标数组，从数据中动态填充
            shape: 'circle',
            center: ['50%', '50%'],
            radius: '80%',
            splitNumber: 5,
            axisLine: { lineStyle: { color: '#FFFFFF' } }, // 坐标轴线颜色
            splitLine: { lineStyle: { color: '#EEEEEE' } }, // 分割线颜色
            splitArea: {
                areaStyle: {
                    // 改变分割区域的颜色，使它看起来更具有科技感
                    color: ['#2C3E50', '#34495E', '#7F8C8D', '#BDC3C7', '#ECF0F1'], // 新的分割区域颜色
                    shadowColor: 'rgba(0, 0, 0, 0.1)', // 可选：添加轻微阴影效果
                    shadowBlur: 10 // 可选：阴影模糊程度
                }
            }
        },
        series: [{
            name: '类别评论总量',
            type: 'radar',
            itemStyle: {
                color: function(params) {
                    // 定义六种颜色数组
                    var colors = ['#3498DB', '#E74C3C', '#2ECC71', '#F39C12', '#9B59B6', '#1ABC9C'];
                    return colors[params.dataIndex % colors.length];
                }
            },
            data: []
        }]
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicList/getCategoryTotalCommentCounts") // 更新API URL
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                // 动态设置指标和数据，使用totalCommentCount代替totalPlayCount
                let categories = response.data.map(item => item.category);
                let commentCounts = response.data.map(item => ({ value: item.totalCommentCount, name: item.category }));

                // 更新图表配置
                option.radar.indicator = categories.map(category => ({ name: category, max: getMaxValue(commentCounts) }));
                option.series[0].data = [{ value: commentCounts.map(cc => cc.value), name: '类别评论总量' }];

                // 应用更新后的配置到图表
                echart3.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 获取最大值用于设定雷达图的最大刻度
    function getMaxValue(data) {
        return Math.max(...data.map(item => item.value));
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echart3.resize();
    });
});

$(document).ready(function () {
    // 初始化ECharts实例
    var echart1 = echarts.init(document.getElementById('echart1'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            backgroundColor: '#FFFFFF', // 提示框背景色
            borderColor: '#CCCCCC', // 提示框边框颜色
            textStyle: {
                color: '#000000' // 提示框文本颜色
            }
        },

        legend: {
            data: ['播放列表数量', '总播放次数'],
            textStyle: { color: '#FFFFFF' } // 图例文字颜色
        },

        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true,
            backgroundColor: '#FFFFFF' // 网格背景色
        },

        xAxis: {
            type: 'category',
            data: [],
            axisLine: { lineStyle: { color: '#FFFFFF' } }, // 坐标轴线颜色
            axisTick: { lineStyle: { color: '#FFFFFF' } }, // 刻度线颜色
            axisLabel: { color: '#FFFFFF' } // 标签颜色
        },

        yAxis: [
            {
                type: 'value',
                name: '播放列表数量',
                nameTextStyle: { color: '#FFFFFF' }, // y轴名称颜色
                axisLine: { lineStyle: { color: '#FFFFFF' } }, // 坐标轴线颜色
                axisTick: { lineStyle: { color: '#FFFFFF' } }, // 刻度线颜色
                axisLabel: { color: '#FFFFFF' }, // 标签颜色
                splitLine: { lineStyle: { color: '#EEEEEE' } } // 分割线颜色
            },
            {
                type: 'value',
                name: '总播放次数',
                nameLocation: 'end',
                nameTextStyle: { color: '#FFFFFF' }, // y轴名称颜色
                axisLine: { show: false }, // 不显示坐标轴线
                axisTick: { show: false }, // 不显示刻度线
                axisLabel: { color: '#FFFFFF' }, // 标签颜色
                splitLine: { show: false } // 不显示分割线
            }
        ],

        series: [
            {
                name: '播放列表数量',
                type: 'bar',
                itemStyle: {
                    color: function(params) {
                        // 定义六种颜色数组
                        var colors = ['#8470FF', '#FF8C00', '#EEB4B4', '#3C8080', '#00BFFF', '#FF4500'];
                        return colors[params.dataIndex % colors.length];
                    }
                },
                data: []
            },
            {
                name: '总播放次数',
                type: 'line',
                yAxisIndex: 1, // 使用第二个y轴
                smooth: true, // 平滑曲线
                symbol: 'circle', // 折线图标记点形状
                symbolSize: 8, // 标记点大小
                itemStyle: {
                    color: '#FF4500' // 折线颜色
                },
                data: []
            }
        ]
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicList/getTop20LongestPlaylists")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                // 获取播放列表长度、总播放次数和播放列表数量
                let playlistLengths = response.data.map(item => item.playlistLength);
                let counts = response.data.map(item => item.playlistCount);
                let playCounts = response.data.map(item => item.totalPlayCount);

                // 更新图表配置
                option.xAxis.data = playlistLengths;
                option.series[0].data = counts;
                option.series[1].data = playCounts;

                // 应用更新后的配置到图表
                echart1.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echart1.resize();
    });
});


$(document).ready(function () {
    // 初始化ECharts实例
    var echart4 = echarts.init(document.getElementById('echart4'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            backgroundColor: '#FFFFFF', // 提示框背景色
            borderColor: '#CCCCCC', // 提示框边框颜色
            textStyle: { color: '#000000' } // 提示框文本颜色
        },

        legend: {
            data: ['平均播放次数', '平均收藏次数', '平均转发次数', '平均评论次数'],
            textStyle: { color: '#ffffff' } // 图例文字颜色
        },

        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true,
            backgroundColor: '#FFFFFF' // 网格背景色
        },

        xAxis: {
            type: 'category',
            data: [],
            axisLine: { lineStyle: { color: '#ffffff' } }, // 坐标轴线颜色
            axisTick: { lineStyle: { color: '#ffffff' } }, // 刻度线颜色
            axisLabel: { color: '#ffffff' } // 标签颜色
        },

        yAxis: {
            type: 'value',
            name: '次数',
            nameTextStyle: { color: '#ffffff' }, // y轴名称颜色
            axisLine: { lineStyle: { color: '#ffffff' } }, // 坐标轴线颜色
            axisTick: { lineStyle: { color: '#ffffff' } }, // 刻度线颜色
            axisLabel: { color: '#ffffff' }, // 标签颜色
            splitLine: { lineStyle: { color: '#EEEEEE' } } // 分割线颜色
        },

        series: [
            {
                name: '平均播放次数',
                type: 'bar',
                stack: '总量',
                itemStyle: { color: '#8470FF' },
                data: []
            },
            {
                name: '平均收藏次数',
                type: 'bar',
                stack: '总量',
                itemStyle: { color: '#FF8C00' },
                data: []
            },
            {
                name: '平均转发次数',
                type: 'bar',
                stack: '总量',
                itemStyle: { color: '#EEB4B4' },
                data: []
            },
            {
                name: '平均评论次数',
                type: 'bar',
                stack: '总量',
                itemStyle: { color: '#3C8080' },
                data: []
            }
        ]
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicList/getCategoryInteractionsDecimal")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                // 获取类别和对应的四种交互指标
                let categories = response.data.map(item => item.category);
                let avgPlayCounts = response.data.map(item => item.avgPlayCount);
                let avgFavoriteCounts = response.data.map(item => item.avgFavoriteCount);
                let avgForwardCounts = response.data.map(item => item.avgForwardCount);
                let avgCommentCounts = response.data.map(item => item.avgCommentCount);

                // 更新图表配置
                option.xAxis.data = categories;
                option.series[0].data = avgPlayCounts;
                option.series[1].data = avgFavoriteCounts;
                option.series[2].data = avgForwardCounts;
                option.series[3].data = avgCommentCounts;

                // 应用更新后的配置到图表
                echart4.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echart4.resize();
    });
});


$(document).ready(function () {
    // 初始化ECharts实例
    var echart8 = echarts.init(document.getElementById('echart8'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { // 坐标轴指示器，坐标轴触发有效
                type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
            },
            textStyle: {
                color: '#ffffff' // 设置提示框字体颜色为白色
            }
        },
        legend: {
            data: ['收藏数量'],
            textStyle: {
                color: '#ffffff' // 设置图例字体颜色为白色
            }
        },
        xAxis: {
            type: 'value',
            axisLabel: {
                color: '#ffffff' // 设置X轴标签字体颜色为白色
            },
            splitLine: {
                lineStyle: {
                    color: ['#333'] // 设置分割线颜色
                }
            }
        },
        yAxis: {
            type: 'category',
            axisLabel: {
                color: '#ffffff' // 设置Y轴标签字体颜色为白色
            },
            data: [] // 这里将填充歌单名称
        },
        series: [{
            name: '收藏数量',
            type: 'bar',
            barWidth: '60%', // 设置柱子宽度
            itemStyle: {
                color: function(params) {
                    // 定义几种颜色数组
                    var colors = ['#8470FF', '#FF8C00', '#EEB4B4', '#3C8080', '#00BFFF', '#FF4500'];
                    return colors[params.dataIndex % colors.length];
                }
            },
            data: [] // 这里将填充收藏数量
        }]
    };

    function updateChart() {
        $.get("http://localhost:8089/getMusicList/getTop30FavoritesPlaylists")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('无效的响应:', response);
                    return;
                }

                // 获取收藏量最高的前十项
                let topTenData = response.data
                    .sort((a, b) => b.favoriteCount - a.favoriteCount)
                    .slice(0, 10);

                // 更新图表配置中的数据
                option.yAxis.data = topTenData.map(item => item.name);
                option.series[0].data = topTenData.map(item => item.favoriteCount);

                // 应用更新后的配置到图表
                echart8.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('获取数据时出错:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echart8.resize();
    });
});