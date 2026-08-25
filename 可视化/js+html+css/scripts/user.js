$(document).ready(function () {
    // 初始化ECharts实例
    var echarts3 = echarts.init(document.getElementById('echarts3'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'item',
            backgroundColor: '#FFFFFF',
            borderColor: '#CCCCCC',
            textStyle: { color: '#000000' }
        },
        legend: {
            data: ['抖音用户数量', '新浪微博用户数量'],
            left: 'center',
            top: 'top',
            textStyle: { color: '#ffffff' }
        },
        series: [
            {
                name: '社交网络用户数量',
                type: 'pie',
                radius: ['40%', '60%'], // 修改此处以适应较小框架
                center: ['50%', '50%'], // 确保饼图居中
                itemStyle: {
                    emphasis: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                },
                data: [] // 数据将会被updateChart函数填充
            }
        ]
    };

    function updateChart() {
        $.get("http://localhost:8089/getUsers/getcompareSocialNetworkUserCounts")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                let pieData = response.data.map(item => ({
                    value: item.userCount,
                    name: `${item.socialnetworks}用户数量`
                }));

                option.series[0].data = pieData;

                echarts3.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echarts3.resize();
    });
});

$(document).ready(function () {
    // 初始化ECharts实例
    var echarts2 = echarts.init(document.getElementById('echarts2'));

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
            data: ['VIP用户数量'],
            left: 'center',
            top: 'top',
            textStyle: { color: '#ffffff' } // 图例文字颜色
        },

        grid: {
            left: '3%',
            right: '8%',
            bottom: '3%',
            containLabel: true,
            backgroundColor: '#FFFFFF' // 网格背景色
        },

        yAxis: {
            type: 'category',
            inverse: true, // 使y轴类别倒序显示，以保持降序视觉效果
            data: [],
            axisLine: { lineStyle: { color: '#ffffff' } }, // 坐标轴线颜色
            axisTick: { lineStyle: { color: '#ffffff' } }, // 刻度线颜色
            axisLabel: { color: '#ffffff' } // 标签颜色
        },

        xAxis: {
            type: 'value',
            name: '用户数量',
            nameTextStyle: { color: '#ffffff' }, // x轴名称颜色
            axisLine: { lineStyle: { color: '#ffffff' } }, // 坐标轴线颜色
            axisTick: { lineStyle: { color: '#ffffff' } }, // 刻度线颜色
            axisLabel: { color: '#ffffff' }, // 标签颜色
            splitLine: { lineStyle: { color: '#EEEEEE' } } // 分割线颜色
        },

        series: [
            {
                name: 'VIP用户数量',
                type: 'bar',
                itemStyle: {
                    color: function(params) {
                        // 定义六种颜色数组
                        var colors = ['#8470FF', '#FF8C00', '#EEB4B4', '#3C8080', '#00BFFF', '#FF4500'];
                        return colors[params.dataIndex % colors.length];
                    }
                },
                data: []
            }
        ],

        dataZoom: [
            {
                type: 'slider', // 这是创建一个可拖拽的滑块
                show: true,
                yAxisIndex: 0,
                filterMode: 'empty',
                start: 0, // 默认显示的数据范围开始值
                end: 50 // 默认显示的数据范围结束值（百分比）
            },
            {
                type: 'inside', // 内置型dataZoom，无需额外空间
                yAxisIndex: 0,
                start: 0,
                end: 50
            }
        ]
    };

    function updateChart() {
        $.get("http://localhost:8089/getUsers/getVipUserDistrictDistribution")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                // 获取地区名称和对应的VIP用户数量，并按VIP用户数量降序排序
                let sortedData = response.data.sort((a, b) => b.vipUserCount - a.vipUserCount);

                let districts = sortedData.map(item => item.district);
                let vipUserCounts = sortedData.map(item => item.vipUserCount);

                // 更新图表配置
                option.yAxis.data = districts;
                option.series[0].data = vipUserCounts;

                // 应用更新后的配置到图表
                echarts2.setOption(option);

                // 确保初始化时dataZoom处于正确的位置
                echarts2.dispatchAction({
                    type: 'dataZoom',
                    startValue: 0,
                    endValue: Math.floor(districts.length * 0.5)
                });
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echarts2.resize();
    });
});
$(document).ready(function () {
    // 初始化ECharts实例
    var echarts4 = echarts.init(document.getElementById('echarts4'));

    // 设置初始选项
    var option = {


        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)', // 提示框背景色
            borderColor: '#333',                    // 提示框边框颜色
            textStyle: { color: '#fff' },           // 提示框文本颜色
            formatter: function (params) {
                if (!params || params.length === 0) return '';
                let param = params[0];
                return param.name + '<br/>' + '总播放次数: ' + param.value;
            }
        },

        xAxis: {
            type: 'category',
            data: ['VIP0', 'VIP1', 'VIP2', 'VIP3', 'VIP4', 'VIP5', 'VIP6', 'VIP7', 'VIP9', 'VIP10', 'VIP11'],
            axisLine: { lineStyle: { color: '#5470c6' } },
            axisLabel: { color: '#fff' }
        },

        yAxis: {
            type: 'value',
            axisLine: { show: false },
            splitLine: { lineStyle: { color: '#5470c6', opacity: 0.2 } },
            axisLabel: { color: '#fff' }
        },

        series: [{
            name: '总播放次数',
            type: 'line',
            smooth: true,
            symbol: 'circle',
            symbolSize: 8,
            itemStyle: {
                color: '#5470c6'
            },
            areaStyle: {
                opacity: 0.8,
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: 'rgba(84, 112, 198, 0.8)'
                }, {
                    offset: 1,
                    color: 'rgba(84, 112, 198, 0.3)'
                }])
            },
            data: []
        }]
    };

    let clickTimeout;

    // 添加点击事件监听器
    echarts4.on('click', function (params) {
        if (params.seriesType === 'line') {
            clearTimeout(clickTimeout);

            // 设置短暂延迟判断是否为双击
            clickTimeout = setTimeout(function () {
                let clickedIndex = params.dataIndex;

                // 更新图表配置以仅显示被点击的数据点
                let newData = Array(option.series[0].data.length).fill(null);
                newData[clickedIndex] = option.series[0].data[clickedIndex];

                option.series[0].data = newData;

                // 应用更新后的配置到图表
                echarts4.setOption(option);
            }, 300); // 300毫秒内如果再次点击则认为是双击
        }
    });

    // 监听双击事件以恢复所有数据
    echarts4.getZr().on('dblclick', function () {
        clearTimeout(clickTimeout); // 确保不会触发单击事件
        updateChart();
    });

    function updateChart() {
        $.get("http://localhost:8089/getUsers/getVipLevelTotalPlaycount")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                // 根据获取的数据更新折线图的value
                let totalPlayCounts = Array(11).fill(0); // 假设有11个VIP等级

                response.data.forEach(item => {
                    let index = item.vipLevel; // VIP等级
                    if (index >= 0 && index < totalPlayCounts.length) {
                        totalPlayCounts[index] = item.totalPlayCount;
                    }
                });

                // 更新图表配置
                option.series[0].data = totalPlayCounts;

                // 应用更新后的配置到图表
                echarts4.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echarts4.resize();
    });
});

$(document).ready(function () {
    // 初始化ECharts实例
    var echarts5 = echarts.init(document.getElementById('echarts5'));

    // 设置初始选项
    var option = {


        tooltip: {
            trigger: 'item',
            backgroundColor: 'rgba(0, 0, 0, 0.8)', // 提示框背景色
            borderColor: '#333',                    // 提示框边框颜色
            textStyle: { color: '#fff' },           // 提示框文本颜色
            formatter: function (params) {
                return params.name + '<br/>' + '总播放次数: ' + params.value;
            }
        },

        series: [{
            name: '总播放次数',
            type: 'pie',
            radius: ['45%', '65%'], // 设置内半径和外半径，形成环图
            avoidLabelOverlap: false,
            itemStyle: {
                borderRadius: 10, // 圆角设置
                borderColor: '#fff',
                borderWidth: 2
            },
            label: {
                show: true,
                position: 'outside'
            },
            emphasis: {
                label: {
                    show: true,
                    fontSize: '20',
                    fontWeight: 'bold'
                }
            },
            data: [],
            color: ['#FFD700', '#5470C6', '#EE4035'] // 金色, 蓝色, 红色
        }]
    };

    let clickTimeout;

    // 添加点击事件监听器
    echarts5.on('click', function (params) {
        clearTimeout(clickTimeout);

        // 设置短暂延迟判断是否为双击
        clickTimeout = setTimeout(function () {
            let clickedName = params.name;

            // 更新图表配置以仅显示被点击的数据项
            let newData = option.series[0].data.filter(item => item.name === clickedName);

            option.series[0].data = newData;

            // 应用更新后的配置到图表
            echarts5.setOption(option);
        }, 300); // 300毫秒内如果再次点击则认为是双击
    });

    // 监听双击事件以恢复所有数据
    echarts5.getZr().on('dblclick', function () {
        clearTimeout(clickTimeout); // 确保不会触发单击事件
        updateChart();
    });

    function updateChart() {
        $.get("http://localhost:8089/getUsers/getSexVsTotalPlaycount")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                // 根据获取的数据更新饼图的value
                let playCountsBySex = [];

                response.data.forEach(item => {
                    let sex = item.sex === 0 ? '未知' : item.sex === 1 ? '男性' : '女性'; // 假设性别编码
                    playCountsBySex.push({
                        value: item.totalPlayCount,
                        name: sex
                    });
                });

                // 更新图表配置
                option.series[0].data = playCountsBySex;

                // 应用更新后的配置到图表
                echarts5.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echarts5.resize();
    });
});

$(document).ready(function () {
    // 初始化ECharts实例
    var echarts1 = echarts.init(document.getElementById('echarts1'));

    // 设置初始选项
    var option = {
        title: {
            subtext: '按用户数量统计',
            textStyle: { color: '#fff' } // 标题字体颜色
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            formatter: function (params) {
                let result = `<strong style="color:#fff;">${params[0].name}</strong><br/>`;
                params.forEach(param => {
                    result += `<span style="color:#fff;">${param.seriesName}: ${param.value} (${(param.data.ratio * 100).toFixed(2)}%)</span><br/>`;
                });
                return result;
            }
        },
        legend: {
            data: ['未知', '男性', '女性'],
            top: 'bottom',
            textStyle: { color: '#fff' } // 图例字体颜色
        },
        toolbox: {
            feature: {
                saveAsImage: {}
            }
        },
        xAxis: {
            type: 'category',
            data: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], // 账户等级
            axisLabel: {
                interval: 0,
                rotate: 45,
                textStyle: { color: '#fff' } // X轴标签字体颜色
            },
            axisLine: { lineStyle: { color: '#fff' } }, // X轴线颜色
            axisTick: { lineStyle: { color: '#fff' } } // X轴刻度线颜色
        },
        yAxis: {
            type: 'value',
            name: '用户数量',
            nameTextStyle: { color: '#fff' }, // Y轴名称字体颜色
            axisLabel: { textStyle: { color: '#fff' } }, // Y轴标签字体颜色
            axisLine: { lineStyle: { color: '#fff' } }, // Y轴线颜色
            splitLine: { lineStyle: { color: '#333' } } // 分割线颜色（这里设为深灰色以保持对比）
        },
        series: [
            {
                name: '未知',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true,
                    position: 'insideRight',
                    color: '#fff' // 条形内部标签字体颜色
                },
                itemStyle: {
                    color: '#ccc'
                },
                data: []
            },
            {
                name: '男性',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true,
                    position: 'insideRight',
                    color: '#fff' // 条形内部标签字体颜色
                },
                itemStyle: {
                    color: '#5470C6'
                },
                data: []
            },
            {
                name: '女性',
                type: 'bar',
                stack: 'total',
                label: {
                    show: true,
                    position: 'insideRight',
                    color: '#fff' // 条形内部标签字体颜色
                },
                itemStyle: {
                    color: '#EE6666'
                },
                data: []
            }
        ]
    };

    function updateChart() {
        $.get("http://localhost:8089/getUsers/getGenderAccountLevelDistribution")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                let sexData = {
                    '未知': [],
                    '男性': [],
                    '女性': []
                };

                response.data.forEach(item => {
                    let sexName = item.sex === 0 ? '未知' : item.sex === 1 ? '男性' : '女性';
                    sexData[sexName].push({
                        value: item.userCount,
                        ratio: item.ratio,
                        accountLevel: item.accountLevel
                    });
                });

                // 更新系列数据
                option.series.forEach(series => {
                    let data = sexData[series.name];
                    series.data = data.map(item => ({
                        value: item.value,
                        ratio: item.ratio,
                        accountLevel: item.accountLevel
                    }));
                });

                // 应用更新后的配置到图表
                echarts1.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echarts1.resize();
    });
});

$(document).ready(function () {
    // 初始化ECharts实例
    var echarts6 = echarts.init(document.getElementById('echarts6'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'item',
            backgroundColor: '#FFFFFF',
            borderColor: '#CCCCCC',
            textStyle: { color: '#000000' }
        },
        legend: {
            data: [], // 数据将会被updateChart函数填充
            left: 'center',
            top: 'top',
            textStyle: { color: '#ffffff' }
        },
        series: [
            {
                name: '音乐类型用户数量',
                type: 'pie',
                radius: ['40%', '70%'], // 调整内圆和外圆的半径比例
                center: ['50%', '50%'], // 确保饼图居中
                roseType: 'radius', // 使用半径模式的玫瑰图
                itemStyle: {
                    emphasis: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)'
                    }
                },
                data: [] // 数据将会被updateChart函数填充
            }
        ]
    };

    function updateChart() {
        $.get("http://localhost:8089/getUsers/getUserFavoriteSongCategories")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                let legendData = [];
                let pieData = [];

                response.data.forEach(item => {
                    legendData.push(item.favoriteType);
                    pieData.push({
                        value: item.userCount,
                        name: item.favoriteType
                    });
                });

                option.legend.data = legendData;
                option.series[0].data = pieData;

                echarts6.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echarts6.resize();
    });
});

$(document).ready(function () {
    // 初始化ECharts实例
    var echarts7 = echarts.init(document.getElementById('echarts7'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'cross' },
            formatter: function (params) {
                var tooltipText = '';
                params.forEach(function (item) {
                    if (item.seriesName === '总播放次数') {
                        tooltipText += item.seriesName + ': ' + item.value.toLocaleString() + '<br/>';
                    } else {
                        tooltipText += item.seriesName + ': ' + item.value + '<br/>';
                    }
                });
                return tooltipText;
            }
        },
        legend: {
            data: ['总播放次数', '总收藏数', '总创作数', '总事件数'],
            left: 'center',
            top: 'top',
            textStyle: { color: '#ffffff' }
        },
        xAxis: {
            type: 'category',
            data: [], // 年龄段数据将会被updateChart函数填充
            boundaryGap: false, // 使折线图在两端不留白
            axisLabel: {
                interval: 0, // 强制显示所有标签
                textStyle: { color: '#ffffff' } // x轴标签文字颜色为白色
            },
            axisLine: {
                lineStyle: { color: '#ffffff' } // x轴线颜色为白色
            },
            axisTick: {
                lineStyle: { color: '#ffffff' } // x轴刻度线颜色为白色
            }
        },
        yAxis: [
            {
                type: 'value',
                name: '播放次数',
                position: 'left',
                alignTicks: true,
                axisLine: { show: true, lineStyle: { color: '#5470C6' } },
                axisLabel: { formatter: '{value}' }
            },
            {
                type: 'value',
                name: '其他活动',
                position: 'right',
                alignTicks: true,
                axisLine: { show: true, lineStyle: { color: '#91CC75' } },
                axisLabel: { formatter: '{value}' }
            }
        ],
        series: [
            {
                name: '总播放次数',
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 8,
                itemStyle: { color: '#5470C6' },
                yAxisIndex: 0, // 使用左y轴
                data: []
            },
            {
                name: '总收藏数',
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 8,
                itemStyle: { color: '#91CC75' },
                yAxisIndex: 1, // 使用右y轴
                data: []
            },
            {
                name: '总创作数',
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 8,
                itemStyle: { color: '#FAC858' },
                yAxisIndex: 1, // 使用右y轴
                data: []
            },
            {
                name: '总事件数',
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 8,
                itemStyle: { color: '#EE6666' },
                yAxisIndex: 1, // 使用右y轴
                data: []
            }
        ]
    };

    function updateChart() {
        $.get("http://localhost:8089/getUsers/getActivityVsAge")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                let ageGroups = [];
                let playCounts = [];
                let collections = [];
                let creations = [];
                let eventCounts = [];

                response.data.forEach(item => {
                    ageGroups.push(item.age);
                    playCounts.push(item.totalPlayCount);
                    collections.push(item.totalCollection);
                    creations.push(item.totalCreation);
                    eventCounts.push(item.totalEventcount);
                });

                option.xAxis.data = ageGroups;
                option.series[0].data = playCounts;
                option.series[1].data = collections;
                option.series[2].data = creations;
                option.series[3].data = eventCounts;

                echarts7.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echarts7.resize();
    });
});


$(document).ready(function () {
    // 初始化ECharts实例
    var echarts8 = echarts.init(document.getElementById('echarts8'));

    // 设置初始选项
    var option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            formatter: function (params) {
                return params[0].name + '<br/>' + params[0].seriesName + ': ' + params[0].value.toLocaleString();
            }
        },
        legend: {
            data: ['活动分数'],
            left: 'center',
            top: 'top',
            textStyle: { color: '#ffffff' }
        },
        xAxis: {
            type: 'value',
            boundaryGap: [0, 0.01],
            axisLabel: { color: '#ffffff' },
            axisLine: { lineStyle: { color: '#ffffff' } },
            axisTick: { lineStyle: { color: '#ffffff' } }
        },
        yAxis: {
            type: 'category',
            data: [], // 用户ID将会被updateChart函数填充
            inverse: true, // 反转y轴，使得最高分在顶部
            axisLabel: { color: '#ffffff', interval: 0 },
            axisLine: { lineStyle: { color: '#ffffff' } },
            axisTick: { show: false }
        },
        series: [
            {
                name: '活动分数',
                type: 'bar',
                barWidth: '60%',
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                        { offset: 0, color: '#5470C6' },
                        { offset: 1, color: '#EE6666' }
                    ])
                },
                data: [] // 活动分数将会被updateChart函数填充
            }
        ]
    };

    function updateChart() {
        $.get("http://localhost:8089/getUsers/getTop20ActiveUsers")
            .done(function (response) {
                if (response.code !== 1 || !Array.isArray(response.data)) {
                    console.error('Invalid response:', response);
                    return;
                }

                let userIds = [];
                let activityScores = [];

                response.data.forEach(item => {
                    userIds.push('用户ID: ' + item.userid);
                    activityScores.push(item.activityScore);
                });

                option.yAxis.data = userIds;
                option.series[0].data = activityScores;

                echarts8.setOption(option);
            })
            .fail(function (jqXHR, textStatus, errorThrown) {
                console.error('Error fetching data:', textStatus, errorThrown);
            });
    }

    // 首次加载时更新图表
    updateChart();

    // 监听窗口大小变化并调整图表大小
    window.addEventListener('resize', function () {
        echarts8.resize();
    });
});