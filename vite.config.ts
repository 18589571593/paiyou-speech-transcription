import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // 加载当前目录下的环境变量
  // 设置第三个参数为 '' 以加载所有环境变量，而不仅仅是 VITE_ 开头的
  const env = loadEnv(mode, (process as any).cwd(), '');

  return {
    plugins: [react()],
    define: {
      // 这一步至关重要：它将 process.env.API_KEY 替换为构建时的实际值
      // 这样符合 @google/genai SDK 的调用规范，也能在浏览器中运行
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    },
    server: {
      host: true
    }
  }
})