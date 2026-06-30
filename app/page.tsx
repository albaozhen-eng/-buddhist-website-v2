import Link from 'next/link';
import { source } from './source';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="max-w-3xl text-center">
        <h1 className="text-5xl font-bold tracking-tight mb-6">如来正法</h1>
        <p className="text-lg text-fc-muted-foreground mb-10">
          弘扬佛法，利乐有情。以正法导引众生，离苦得乐。
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/docs"
            className="rounded-lg bg-fc-primary px-6 py-3 text-fc-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            浏览法典
          </Link>
          <Link
            href="/docs/intro"
            className="rounded-lg border border-fc-border px-6 py-3 font-medium hover:bg-fc-muted transition-colors"
          >
            了解更多
          </Link>
        </div>
      </div>

      <div className="mt-20 grid gap-6 sm:grid-cols-3 max-w-4xl w-full">
        <div className="rounded-xl border border-fc-border p-6 text-center">
          <div className="text-3xl mb-3">📖</div>
          <h2 className="font-semibold mb-2">三藏经典</h2>
          <p className="text-sm text-fc-muted-foreground">经、律、论三藏，佛陀教法之根本。</p>
        </div>
        <div className="rounded-xl border border-fc-border p-6 text-center">
          <div className="text-3xl mb-3">🧘</div>
          <h2 className="font-semibold mb-2">禅修指导</h2>
          <p className="text-sm text-fc-muted-foreground">止观双运，定慧等学，指引修行道路。</p>
        </div>
        <div className="rounded-xl border border-fc-border p-6 text-center">
          <div className="text-3xl mb-3">💡</div>
          <h2 className="font-semibold mb-2">佛法问答</h2>
          <p className="text-sm text-fc-muted-foreground">解答疑惑，正信正行，破迷开悟。</p>
        </div>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-3 max-w-4xl w-full">
        <Link href="/docs/intro" className="rounded-lg border border-fc-border p-4 hover:bg-fc-muted transition-colors">
          <h3 className="font-medium mb-1">入门指南 →</h3>
          <p className="text-sm text-fc-muted-foreground">了解佛教基本概念与修行方法</p>
        </Link>
        <Link href="/docs/basics" className="rounded-lg border border-fc-border p-4 hover:bg-fc-muted transition-colors">
          <h3 className="font-medium mb-1">佛学基础 →</h3>
          <p className="text-sm text-fc-muted-foreground">四谛、八正道、十二因缘</p>
        </Link>
        <Link href="/docs/meditation" className="rounded-lg border border-fc-border p-4 hover:bg-fc-muted transition-colors">
          <h3 className="font-medium mb-1">禅修实践 →</h3>
          <p className="text-sm text-fc-muted-foreground">坐禅、行禅、观呼吸的修习方法</p>
        </Link>
      </div>
    </main>
  );
}
