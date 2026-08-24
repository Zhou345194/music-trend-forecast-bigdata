import csv
import time
import random
import pandas as pd
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service as ChromeService
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import TimeoutException, NoSuchElementException, StaleElementReferenceException

chrome_driver = r"C:\Program Files\Google\Chrome\Application\chromedriver.exe"
options = webdriver.ChromeOptions()
options.add_argument('--headless')  # 设置为无Gui界面，这样就不用每爬一个用户就重新打开一次浏览器
options.add_argument("--disable-gpu")
options.add_argument("user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36")

# UserID           ：U账号
# id
# NickName      ：昵称
# Sex                 ：性别 （男：1
# 女： 2 未知:0）
# VipLevel          ：vip
# 等级
# AccountLevel   ：账号等级
# EventCount      ：动态数
# FollowCount      ：关注数
# Fans                  ：粉丝数量
# District               ：所在地区
# Age                    ：年龄
# SocialNetworks  ： 社交网络
# Frequency           ：累计听歌（单位：首）
# Creation               ：创建的歌单数
# Collection             ：收藏的歌单数
'''
函数说明：
作用：获取指定用户的指定详细信息
参数：
    UserID：string格式的用户id
返回：
    UserInfo_list：包含某一用户各个信息字段值的列表
'''


def GetUserInfo(UserID):
    UserInfo_list = []
    url = 'https://music.163.com/user/home?id=' + UserID
    service = ChromeService(chrome_driver)
    browser = webdriver.Chrome(service=service, options=options)
    browser.set_window_size(1, 10)
    try:
        browser.get(url)
        wait = WebDriverWait(browser, 60)  # 增加等待时间
        iframe = wait.until(EC.presence_of_element_located((By.ID, "g_iframe")))
        browser.switch_to.frame(iframe)

        h2 = wait.until(EC.presence_of_element_located((By.ID, "j-name-wrap")))
        spans = h2.find_elements(By.TAG_NAME, "span")

        # 获取昵称
        NickName = spans[0].get_attribute('innerText')

        # 获取Vip等级
        VipLevel = spans[1].get_attribute('class')
        if VipLevel != " ":
            VipLevel = " ".join(VipLevel.split())
        else:
            VipLevel = "NS"

        # 获取账号等级
        AccountLevel = spans[2].get_attribute('innerText')

        # 获取性别 1：男性  2：女性  0：未知
        Sex = h2.find_elements(By.TAG_NAME, "i")[1].get_attribute('class')[-1:]

        head_box_dl = browser.find_element(By.ID, "head-box")

        tab_box_ul = head_box_dl.find_element(By.ID, "tab-box")
        li_list = tab_box_ul.find_elements(By.TAG_NAME, "li")
        # 获取动态数
        EventCount = li_list[0].find_element(By.ID, "event_count").get_attribute('innerText')
        # 获取关注数
        FollowCount = li_list[1].find_element(By.ID, "follow_count").get_attribute('innerText')
        # 获取粉丝数
        Fans = li_list[2].find_element(By.ID, "fan_count").get_attribute('innerText')

        # 获取所在地区
        District = ""
        try:
            District = head_box_dl.find_element(By.XPATH, "//span[contains(text(),'所在地区')]").get_attribute(
                'innerText')
            District = District[5:]
            District = " ".join(District.split())
            District = "-".join(District.split(" - "))
        except NoSuchElementException:
            District = "NS"

        # 获取年龄
        Age = []
        try:
            age_span = head_box_dl.find_element(By.ID, "age")
            data_age = time.localtime(int(age_span.get_attribute('data-age')[0:-3]))
            data_age = time.strftime("%Y-%m-%d", data_age)
            Age.append(data_age)
            era = age_span.find_element(By.TAG_NAME, "span").get_attribute('innerText')
            Age.append(era)
        except NoSuchElementException:
            Age.append("NS")

        # 获取社交网络
        SocialNetworks = []
        try:
            span = head_box_dl.find_element(By.XPATH, "//span[contains(text(),'社交网络：')]")
            ul = head_box_dl.find_element(By.XPATH, "//ul[@class = 'u-logo u-logo-s f-cb']")
            lis = ul.find_elements(By.TAG_NAME, "li")
            for li in lis:
                SocialNetwork_name = li.find_element(By.TAG_NAME, "a").get_attribute('title')
                SocialNetworks.append(SocialNetwork_name)
        except NoSuchElementException:
            SocialNetworks.append("NS")

        # 获取累计听歌数
        Frequency = ""
        try:
            rHeader = browser.find_element(By.ID, "rHeader")
            h4_text = rHeader.find_element(By.XPATH, "//h4[contains(text(),'累积听歌')]").get_attribute('innerText')[
                      4:-1]
            Frequency = h4_text
        except NoSuchElementException:
            Frequency = "NS"

        # 获取创建歌单数
        Creation = ""
        try:
            cHeader = browser.find_element(By.ID, "cHeader")
            Creation = cHeader.find_element(By.XPATH, "//span[contains(text(),'创建的歌单')]").get_attribute(
                'innerText')
            Creation = "".join(Creation.split())
            Creation = Creation.split("歌单（")[1][0:-1]
        except NoSuchElementException:
            Creation = "NS"

        # 获取收藏的歌单数
        Collection = ""
        try:
            sHeader = browser.find_element(By.ID, "sHeader")
            Collection = sHeader.find_element(By.XPATH, "//span[contains(text(),'收藏的歌单')]").get_attribute(
                'innerText')
            Collection = "".join(Collection.split())
            Collection = Collection.split("歌单（")[1][0:-1]
        except NoSuchElementException:
            Collection = "NS"

        UserInfo_list.extend([NickName, Sex, Age, VipLevel, AccountLevel, District,
                              EventCount, FollowCount, Fans, SocialNetworks, Frequency,
                              Creation, Collection])


    except (TimeoutException, NoSuchElementException, StaleElementReferenceException) as e:
        print(f"Error occurred while fetching user info for {UserID}: {e}")
    finally:
        time.sleep(random.uniform(0.5, 1.5))  # 随机延迟0.5到1.5秒
        browser.quit()  # 爬完一个用户就要关掉当前浏览器
        return UserInfo_list
'''
用来执行爬取所有用户的详细信息
'''
def start():
    UserIDList = list(pd.read_csv("网易云用户数据/UserID.csv", encoding="utf8")["UserID"])
    with open("网易云用户数据/UsersInfo.csv", 'w', newline='', encoding='utf-8') as f:  # 新打开一个文件用来写入爬取到的用户信息
        writer = csv.writer(f)
        headers = ["UserID", "NickName", "Sex", "Age", "VipLevel", "AccountLevel", "District",
                   "EventCount", "FollowCount", "Fans", "SocialNetworks", "Frequency",
                   "Creation", "Collection"]
        writer.writerow(headers)
        i = 0  # 用于控制从UsersID.csv文件中的第i个用户开始爬起，这样避免中途出意外后又得从头开始爬起
        for userID in UserIDList[i:]:
            print(i, end="")
            row = [userID]
            UserInfo = GetUserInfo(str(userID))
            if len(UserInfo) != 0:
                row = row + UserInfo
                writer.writerow(row)
            else:
                print("?", userID, end="")
            print(".", end=" ")
            if i % 100 == 0:
                time.sleep(random.uniform(2, 3))  # 每爬取100个用户，则随机暂停2-3秒
            i += 1

start()