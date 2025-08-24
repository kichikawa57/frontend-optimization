import { describe, it, expect } from 'vitest'
import { execSync } from 'child_process'
import { performance } from 'perf_hooks'
import fs from 'fs'
import path from 'path'

describe('Build Performance Tests', () => {
  it('should test Next.js build performance', async () => {
    const buildStartTime = performance.now()
    
    try {
      // Run Next.js build
      execSync('npm run build', { 
        cwd: process.cwd(),
        stdio: 'pipe',
        timeout: 120000 // 2 minutes timeout
      })
      
      const buildEndTime = performance.now()
      const buildDuration = buildEndTime - buildStartTime
      
      console.log(`Build completed in: ${(buildDuration / 1000).toFixed(2)} seconds`)
      
      expect(buildDuration).toBeLessThan(60000) // Should build within 60 seconds
      
      // Check if build directory exists
      const buildDir = path.join(process.cwd(), '.next')
      expect(fs.existsSync(buildDir)).toBe(true)
      
    } catch (error) {
      console.error('Build failed:', error)
      throw error
    }
  }, 120000) // 2 minutes timeout for this test

  it('should analyze build output sizes', () => {
    const buildDir = path.join(process.cwd(), '.next')
    
    if (!fs.existsSync(buildDir)) {
      console.log('Build directory not found, skipping size analysis')
      return
    }

    // Check for JavaScript chunks
    const staticDir = path.join(buildDir, 'static', 'chunks')
    if (fs.existsSync(staticDir)) {
      const chunks = fs.readdirSync(staticDir)
        .filter(file => file.endsWith('.js'))
        .map(file => {
          const filePath = path.join(staticDir, file)
          const stats = fs.statSync(filePath)
          return {
            name: file,
            size: stats.size,
            sizeKB: (stats.size / 1024).toFixed(2)
          }
        })

      console.log('JavaScript chunks:')
      chunks.forEach(chunk => {
        console.log(`  ${chunk.name}: ${chunk.sizeKB}KB`)
        
        // Warn about large chunks (over 250KB)
        if (chunk.size > 250 * 1024) {
          console.warn(`  ⚠️  Large chunk detected: ${chunk.name} (${chunk.sizeKB}KB)`)
        }
      })

      const totalSize = chunks.reduce((sum, chunk) => sum + chunk.size, 0)
      const totalSizeKB = (totalSize / 1024).toFixed(2)
      
      console.log(`Total JS bundle size: ${totalSizeKB}KB`)
      
      // Expect reasonable total size (under 1MB for this simple app)
      expect(totalSize).toBeLessThan(1024 * 1024) // 1MB
    }
  })

  it('should verify dynamic imports are properly split', () => {
    const buildDir = path.join(process.cwd(), '.next')
    
    if (!fs.existsSync(buildDir)) {
      console.log('Build directory not found, skipping chunk analysis')
      return
    }

    const staticDir = path.join(buildDir, 'static', 'chunks')
    if (fs.existsSync(staticDir)) {
      const chunks = fs.readdirSync(staticDir).filter(file => file.endsWith('.js'))
      
      // We expect to have separate chunks for our dynamic components
      console.log(`Found ${chunks.length} JavaScript chunks`)
      
      // With dynamic imports, we should have more than just the main bundle
      expect(chunks.length).toBeGreaterThan(1)
      
      chunks.forEach(chunk => {
        console.log(`Chunk: ${chunk}`)
      })
    }
  })
})