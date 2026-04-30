import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Website() {
  return (
    <div className="font-sans text-gray-800">
      {/* Header */}
      <header className="bg-blue-900 text-white p-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">蔚蓝海岸教育咨询</h1>
          <p className="text-xs opacity-80">Blue Coast Education Consulting</p>
        </div>
        <Button className="bg-white text-blue-900">立即咨询</Button>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-500 text-white p-16 text-center">
        <h2 className="text-4xl font-bold mb-4">通往世界名校，从新加坡开始</h2>
        <p className="text-lg mb-6">专注新加坡国立大学申请 + 高端实习内推</p>
        <Button className="bg-white text-blue-800">获取专属方案</Button>
      </section>

      {/* Core Advantages */}
      <section className="p-12 bg-white">
        <h3 className="text-2xl font-bold text-center mb-10">为什么选择我们</h3>
        <div className="grid md:grid-cols-4 gap-6">
          <Card className="rounded-2xl shadow">
            <CardContent className="p-6 text-center">
              <h4 className="font-semibold">专注新加坡</h4>
              <p className="text-sm mt-2">深耕NUS申请体系</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow">
            <CardContent className="p-6 text-center">
              <h4 className="font-semibold">名校成功案例</h4>
              <p className="text-sm mt-2">真实Offer积累</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow">
            <CardContent className="p-6 text-center">
              <h4 className="font-semibold">高端内推资源</h4>
              <p className="text-sm mt-2">金融/科技/咨询</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl shadow">
            <CardContent className="p-6 text-center">
              <h4 className="font-semibold">一对一服务</h4>
              <p className="text-sm mt-2">定制化规划</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Services */}
      <section className="p-12 bg-gray-100">
        <h3 className="text-2xl font-bold text-center mb-10">核心服务</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-3">新加坡国立大学申请</h3>
              <ul className="text-sm space-y-2">
                <li>✔ 背景评估与选校规划</li>
                <li>✔ 文书深度打造</li>
                <li>✔ 全流程申请跟进</li>
                <li>✔ 面试辅导</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-3">高端实习内推</h3>
              <ul className="text-sm space-y-2">
                <li>✔ 名企真实岗位</li>
                <li>✔ 内推渠道资源</li>
                <li>✔ 简历优化</li>
                <li>✔ 面试培训</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Cases */}
      <section className="p-12 bg-white">
        <h3 className="text-2xl font-bold text-center mb-10">成功案例</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <Card><CardContent className="p-4">双非背景 → NUS录取</CardContent></Card>
          <Card><CardContent className="p-4">GPA 3.2 → 金融硕士Offer</CardContent></Card>
          <Card><CardContent className="p-4">无实习 → 顶级咨询公司内推</CardContent></Card>
        </div>
      </section>

      {/* Process */}
      <section className="bg-blue-50 p-12">
        <h3 className="text-2xl font-bold text-center mb-8">服务流程</h3>
        <div className="grid md:grid-cols-5 gap-4 text-center text-sm">
          <div>1. 咨询评估</div>
          <div>2. 方案规划</div>
          <div>3. 执行申请</div>
          <div>4. 获取Offer</div>
          <div>5. 后续支持</div>
        </div>
      </section>

      {/* CTA */}
      <section className="p-12 text-center bg-blue-900 text-white">
        <h3 className="text-2xl font-bold mb-4">现在开始你的名校之路</h3>
        <p className="mb-6">获取专属留学 + 实习规划方案</p>
        <Button className="bg-white text-blue-900">添加微信咨询</Button>
      </section>

      {/* Contact */}
      <section className="p-12">
        <h3 className="text-2xl font-bold mb-4">联系我们</h3>
        <p>📞 电话：86-16615199540</p>
        <p>📧 邮箱：908921651@qq.com</p>
        <p>📍 厦门办公室：中国福建省厦门市思明区湖滨西路81号</p>
        <p>📍 常州办公室：中国江苏省常州市天宁区金融商务广场6号楼</p>
        <p className="mt-4">💬 微信：16615199540</p>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-center p-4 text-sm">
        © 2026 蔚蓝海岸教育咨询 | 专注高端留学与职业发展
      </footer>
    </div>
  );
}
