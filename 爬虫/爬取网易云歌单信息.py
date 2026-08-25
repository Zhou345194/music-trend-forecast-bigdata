# -*- coding: utf-8 -*-
import requests as rq
from bs4 import BeautifulSoup
import pandas as pd
import numpy as np
import  concurrent.futures
# 防止 爆红警告
import warnings
warnings.filterwarnings('ignore')

limit=10000 #热门歌单播放量筛选下限
headers = {
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8,fil;q=0.7",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive",
    "Pragma": "no-cache",
    "Sec-Fetch-Dest": "document",
    "Sec-Fetch-Mode": "navigate",
    "Sec-Fetch-Site": "none",
    "Sec-Fetch-User": "?1",
    "Upgrade-Insecure-Requests": "1",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "sec-ch-ua": "\"Google Chrome\";v=\"131\", \"Chromium\";v=\"131\", \"Not_A Brand\";v=\"24\"",
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": "\"Windows\""
}
headers1={
    'Referer': 'http://music.163.com/',
    'Host': 'music.163.com',
    'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    'Accept':'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.9',
}

url_list=[]
finall_list=[]
count=0

# 获取网站内容的框架
def getHTMLText(url,headers):
    try:
        r=rq.get(url,headers=headers,verify=False)
        r.raise_for_status()
        r.encoding=r.apparent_encoding
        return r.text
    except :
        import traceback
        print(traceback.print_exc())
        return '网络解析错误'


# 获取首页分类下歌单的URL，最后形成url_list
def get_url(cat,depth):
    start_url='https://music.163.com/discover/playlist/?order=hot&cat='+cat
    for i in range(depth):
        try:
            url=start_url+'&limit=35'+'&offset='+str(35*(i+1))
            html=getHTMLText(url,headers)
            parse_main(html)
        except:
            print('失败')
            continue


#解析单个的url
def parse_main(html):
    soup=BeautifulSoup(html,'html.parser')
    c=soup.find_all('li')
    print(f' 数量量为： ===> {len(c)}')
    for unit in c:
        try:
            name_url=unit.find('a',{'class':'tit f-thide s-fc0'}) #这里有url，名字的信息
            number=eval(unit.find('span',{'class':'nb'}).text.replace('万','0000')) # 这里获取的是播放量的信息，用于筛选
            lists=[name_url['title'].replace(u'\xa0',u' '),number,name_url['href']]
            print(f' ---> {lists}')
            url_list.append(lists)

        except:
            continue

    print(f' url_list --->  {url_list}')
#进入歌单内部解析，获取播放量，收藏量等信息
def parse_single(listid):
    global count
    count +=1
    singleurl='https://music.163.com/'+listid
    singletext=getHTMLText(singleurl,headers=headers1)
    soup=BeautifulSoup(singletext,'html.parser')
    try:
        play_count=eval(soup.find('strong',{'class':'s-fc6'}).text) #播放次数
        fav=soup.find('a',{'class':'u-btni u-btni-fav'}).i.text.strip('(').strip(')') #收藏量
        if ('万') in fav:
            fav=eval(fav.replace('万','0000'))
        try:
            share=eval(soup.find('a',{'class':'u-btni u-btni-share'}).i.text.strip('(').strip(')')) #转发量
        except:
            share = 0
        try:
            comment=eval(soup.find('a',{'data-res-action':'comment'}).i.span.text) #评论数
        except:
            comment=0
        length=eval(soup.find('span',{'id':'playlist-track-count'}).text) #歌单长度
        date=soup.find('span',{'class':'time s-fc4'}).text[:10] #歌单创建日期
        name=soup.find('h2',{'class':'f-ff2 f-brk'}).text.replace(u'\xa0',u' ') #歌单名
        tags=soup.find('a',{'class':'u-tag'})
        if not tags:
            tags=''
        else:
            tags = tags.text.replace(u'\xa0', u' ')
        print(f' tags ---> {tags}')

        list1=[name,date,play_count,fav,share,comment,length,tags]
        print(f' list1 ---> {list1}')
        finall_list.append(list1)
        print('解析第{}个歌单成功'.format(count))
    except:
        import traceback
        print(traceback.print_exc())
        print(f'解析第{count}个歌单失败 ---> {singleurl}')
        return finall_list


def main(type,depth=1):
    get_url(type,depth=depth)
    print(f'歌单列表获取完成 ---> {url_list}')
    if not url_list:  # 检查 url_list 是否为空
        print("警告：url_list 为空")
        return
    print(url_list)
    a=pd.DataFrame(url_list)
    b=list(a[2])
    with concurrent.futures.ThreadPoolExecutor() as executor:
        executor.map(parse_single,b)
    #多线程
    print(finall_list)
    a=pd.DataFrame(finall_list)
    b=pd.DataFrame(url_list)
    title_list=['名称','创建日期','播放次数','收藏量','转发量','评论数','歌单长度','tag1']
    c=pd.Series(title_list)
    a.columns=c
    a.to_csv('{}.csv'.format(type)) # 数据输出到excel
type_list=['流行','摇滚','民谣','电子','说唱','华语','韩语','欧美','轻音乐','乡村', '00后', '经典']
# type_list=['流行']
for i in type_list:
    main(i,depth=30)