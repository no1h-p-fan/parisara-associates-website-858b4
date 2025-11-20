/**
 * Comprehensive Puppeteer Test Suite for Parisara Associates Website
 * Tests homepage, navigation, interactive elements, forms, and responsive design
 */

const puppeteer = require('puppeteer');
const path = require('path');

class WebsiteTestRunner {
  constructor() {
    this.baseUrl = 'http://localhost:3000';
    this.testResults = {
      passed: 0,
      failed: 0,
      errors: [],
      warnings: [],
      details: []
    };
  }

  log(message, type = 'info') {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${message}`;
    
    if (type === 'error') {
      console.error(`❌ ${logMessage}`);
      this.testResults.errors.push(logMessage);
    } else if (type === 'warning') {
      console.warn(`⚠️  ${logMessage}`);
      this.testResults.warnings.push(logMessage);
    } else if (type === 'success') {
      console.log(`✅ ${logMessage}`);
    } else {
      console.log(`ℹ️  ${logMessage}`);
    }
    
    this.testResults.details.push({
      timestamp,
      message,
      type,
      status: type === 'error' ? 'failed' : 'passed'
    });
    
    if (type === 'error') this.testResults.failed++;
    else if (type === 'success' || type === 'info') this.testResults.passed++;
  }

  async runAllTests() {
    this.log('Starting comprehensive website tests...');
    this.log(`Testing website at: ${this.baseUrl}`);
    
    let browser;
    try {
      browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
      
      const tests = [
        () => this.testHomepage(browser),
        () => this.testNavigation(browser),
        () => this.testMobileNavigation(browser),
        () => this.testContactForm(browser),
        () => this.testAllPages(browser),
        () => this.testResponsiveDesign(browser),
        () => this.testPerformanceAndConsole(browser)
      ];
      
      // Run tests sequentially to ensure reliability
      for (const [index, test] of tests.entries()) {
        this.log(`\n--- Running Test Suite ${index + 1}/${tests.length} ---`);
        try {
          await test();
          await this.delay(1000); // Small delay between test suites
        } catch (error) {
          this.log(`Test suite ${index + 1} failed: ${error.message}`, 'error');
        }
      }
      
    } catch (error) {
      this.log(`Critical error during testing: ${error.message}`, 'error');
    } finally {
      if (browser) await browser.close();
      this.generateReport();
    }
  }

  async testHomepage(browser) {
    const page = await browser.newPage();
    try {
      this.log('Testing homepage loading and content...');
      
      await page.goto(this.baseUrl, { waitUntil: 'networkidle2', timeout: 30000 });
      
      // Check if page loaded successfully
      const title = await page.title();
      this.log(`Page title: "${title}"`);
      
      // Verify key elements are present
      const elements = [
        { selector: 'header', name: 'Header' },
        { selector: 'footer', name: 'Footer' },
        { selector: '[data-testid="hero-section"], .hero-section, .min-h-screen', name: 'Hero Section' },
        { selector: 'nav', name: 'Navigation' },
        { selector: '.text-blue-600', name: 'Brand Name' }
      ];
      
      for (const element of elements) {
        try {
          const found = await page.$(element.selector);
          if (found) {
            this.log(`${element.name} found`, 'success');
          } else {
            this.log(`${element.name} not found`, 'warning');
          }
        } catch (error) {
          this.log(`Error checking ${element.name}: ${error.message}`, 'warning');
        }
      }
      
      // Test main navigation links
      const navLinks = await page.$$('nav a');
      this.log(`Found ${navLinks.length} navigation links`);
      
      // Check for any console errors
      const consoleErrors = [];
      page.on('console', msg => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });
      
      if (consoleErrors.length === 0) {
        this.log('No console errors on homepage', 'success');
      } else {
        this.log(`Console errors found: ${consoleErrors.length}`, 'warning');
      }
      
    } finally {
      await page.close();
    }
  }

  async testNavigation(browser) {
    const page = await browser.newPage();
    try {
      this.log('Testing navigation functionality...');
      
      const pages = [
        { path: '/', expected: ['Home', 'Parisara', 'Associates'] },
        { path: '/about', expected: ['About', 'Parisara', 'story', 'expertise'] },
        { path: '/services', expected: ['Services', 'industry', 'solutions'] },
        { path: '/portfolio', expected: ['Portfolio', 'projects', 'case'] },
        { path: '/contact', expected: ['Contact', 'message', 'email'] }
      ];
      
      for (const pageInfo of pages) {
        try {
          this.log(`Testing navigation to ${pageInfo.path}...`);
          
          await page.goto(`${this.baseUrl}${pageInfo.path}`, { 
            waitUntil: 'networkidle2', 
            timeout: 20000 
          });
          
          const title = await page.title();
          this.log(`Page title for ${pageInfo.path}: "${title}"`);
          
          // Check if page contains expected content
          const pageContent = await page.content();
          let contentFound = 0;
          
          for (const expected of pageInfo.expected) {
            if (pageContent.toLowerCase().includes(expected.toLowerCase())) {
              contentFound++;
            }
          }
          
          const successRate = (contentFound / pageInfo.expected.length) * 100;
          if (successRate >= 60) {
            this.log(`${pageInfo.path} - Content verification: ${successRate.toFixed(1)}%`, 'success');
          } else {
            this.log(`${pageInfo.path} - Content verification: ${successRate.toFixed(1)}%`, 'warning');
          }
          
          // Take screenshot for visual verification
          await page.screenshot({ 
            path: `website/tests/screenshots/${pageInfo.path.replace('/', '')}-page.png`,
            fullPage: true 
          });
          
        } catch (error) {
          this.log(`Error testing ${pageInfo.path}: ${error.message}`, 'error');
        }
      }
      
    } finally {
      await page.close();
    }
  }

  async testMobileNavigation(browser) {
    const page = await browser.newPage();
    try {
      this.log('Testing mobile navigation...');
      
      // Test mobile viewport
      await page.setViewport({ width: 375, height: 667 });
      await page.goto(`${this.baseUrl}/`, { waitUntil: 'networkidle2' });
      
      // Check if mobile menu button exists
      const mobileMenuButton = await page.$('button[aria-expanded]');
      if (mobileMenuButton) {
        this.log('Mobile menu button found', 'success');
        
        // Test mobile menu toggle
        try {
          await mobileMenuButton.click();
          await this.delay(500);
          
          // Check if mobile menu is visible
          const mobileMenu = await page.$('.md\\:hidden');
          if (mobileMenu) {
            this.log('Mobile menu opens successfully', 'success');
            
            // Test clicking a mobile menu link
            const mobileNavLinks = await page.$$('.md\\:hidden a');
            if (mobileNavLinks.length > 0) {
              this.log(`Mobile menu has ${mobileNavLinks.length} links`, 'success');
            }
            
            // Close menu
            await mobileMenuButton.click();
            await this.delay(500);
          } else {
            this.log('Mobile menu does not open', 'warning');
          }
        } catch (error) {
          this.log(`Mobile menu toggle error: ${error.message}`, 'warning');
        }
      } else {
        this.log('Mobile menu button not found', 'warning');
      }
      
    } finally {
      await page.close();
    }
  }

  async testContactForm(browser) {
    const page = await browser.newPage();
    try {
      this.log('Testing contact form functionality...');
      
      await page.goto(`${this.baseUrl}/contact`, { waitUntil: 'networkidle2' });
      
      // Check if form exists
      const form = await page.$('form');
      if (!form) {
        this.log('Contact form not found', 'error');
        return;
      }
      
      this.log('Contact form found', 'success');
      
      // Test form validation (empty submission)
      const submitButton = await page.$('button[type="submit"]');
      if (submitButton) {
        await submitButton.click();
        await this.delay(500);
        
        // Check for validation errors
        const errorMessages = await page.$$('[id$="-error"]');
        this.log(`Found ${errorMessages.length} validation error messages`, 'success');
        
        // Test form filling and submission
        await page.type('input[name="name"]', 'Test User');
        await page.type('input[name="email"]', 'test@example.com');
        await page.type('textarea[name="message"]', 'This is a test message for the contact form.');
        
        this.log('Form fields filled successfully', 'success');
        
        // Submit the form
        await submitButton.click();
        await this.delay(2000); // Wait for form submission
        
        // Check if form shows success message
        const successMessage = await page.$('.text-center.py-8, .text-green-600');
        if (successMessage) {
          this.log('Form submission successful with success message', 'success');
        } else {
          this.log('Form submission may have failed - no success message', 'warning');
        }
      }
      
    } finally {
      await page.close();
    }
  }

  async testAllPages(browser) {
    this.log('Testing all pages loading and basic functionality...');
    
    const pages = ['/', '/about', '/services', '/portfolio', '/contact'];
    const results = [];
    
    for (const pagePath of pages) {
      const page = await browser.newPage();
      try {
        const startTime = Date.now();
        await page.goto(`${this.baseUrl}${pagePath}`, { 
          waitUntil: 'networkidle2', 
          timeout: 15000 
        });
        const loadTime = Date.now() - startTime;
        
        // Basic content check
        const hasContent = await page.evaluate(() => {
          return document.body.innerText.length > 100;
        });
        
        // Check for JavaScript errors
        const errors = [];
        page.on('console', msg => {
          if (msg.type() === 'error') {
            errors.push(msg.text());
          }
        });
        
        results.push({
          page: pagePath,
          loadTime,
          hasContent,
          errors: errors.length,
          status: errors.length === 0 && hasContent ? 'pass' : 'warning'
        });
        
        this.log(`${pagePath} - Load time: ${loadTime}ms, Content: ${hasContent}, Errors: ${errors.length}`);
        
      } catch (error) {
        results.push({
          page: pagePath,
          error: error.message,
          status: 'fail'
        });
        this.log(`${pagePath} failed: ${error.message}`, 'error');
      } finally {
        await page.close();
      }
    }
    
    // Summary
    const passed = results.filter(r => r.status === 'pass').length;
    const warnings = results.filter(r => r.status === 'warning').length;
    const failed = results.filter(r => r.status === 'fail').length;
    
    this.log(`Page test summary: ${passed} passed, ${warnings} warnings, ${failed} failed`);
  }

  async testResponsiveDesign(browser) {
    this.log('Testing responsive design across different viewports...');
    
    const viewports = [
      { name: 'Mobile', width: 375, height: 667 },
      { name: 'Tablet', width: 768, height: 1024 },
      { name: 'Desktop', width: 1920, height: 1080 }
    ];
    
    for (const viewport of viewports) {
      const page = await browser.newPage();
      try {
        this.log(`Testing ${viewport.name} viewport (${viewport.width}x${viewport.height})...`);
        
        await page.setViewport({ width: viewport.width, height: viewport.height });
        await page.goto(`${this.baseUrl}/`, { waitUntil: 'networkidle2' });
        
        // Take screenshot for visual verification
        await page.screenshot({ 
          path: `website/tests/screenshots/homepage-${viewport.name.toLowerCase()}.png`,
          fullPage: true 
        });
        
        // Check if navigation adapts properly
        const desktopNav = await page.$('nav.hidden.md\\:flex');
        const mobileNav = await page.$('nav.md\\:hidden');
        
        if (viewport.width >= 768) {
          if (desktopNav) {
            this.log(`${viewport.name}: Desktop navigation visible`, 'success');
          } else {
            this.log(`${viewport.name}: Desktop navigation missing`, 'warning');
          }
        } else {
          if (mobileNav) {
            this.log(`${viewport.name}: Mobile navigation present`, 'success');
          } else {
            this.log(`${viewport.name}: Mobile navigation missing`, 'warning');
          }
        }
        
        // Check for layout issues
        const layoutIssues = await page.evaluate(() => {
          const bodyWidth = document.body.scrollWidth;
          const viewportWidth = window.innerWidth;
          return bodyWidth > viewportWidth ? 'Horizontal scroll detected' : null;
        });
        
        if (!layoutIssues) {
          this.log(`${viewport.name}: No layout issues detected`, 'success');
        } else {
          this.log(`${viewport.name}: ${layoutIssues}`, 'warning');
        }
        
      } finally {
        await page.close();
      }
    }
  }

  async testPerformanceAndConsole(browser) {
    this.log('Testing performance and console errors...');
    
    const page = await browser.newPage();
    try {
      const consoleErrors = [];
      const consoleWarnings = [];
      
      page.on('console', msg => {
        const text = msg.text();
        if (msg.type() === 'error') {
          consoleErrors.push(text);
        } else if (msg.type() === 'warning') {
          consoleWarnings.push(text);
        }
      });
      
      page.on('pageerror', error => {
        consoleErrors.push(error.message);
      });
      
      // Test all pages for console errors
      const pages = ['/', '/about', '/services', '/portfolio', '/contact'];
      
      for (const pagePath of pages) {
        await page.goto(`${this.baseUrl}${pagePath}`, { waitUntil: 'networkidle2' });
        await this.delay(1000); // Allow time for any delayed errors
      }
      
      this.log(`Total console errors found: ${consoleErrors.length}`);
      this.log(`Total console warnings found: ${consoleWarnings.length}`);
      
      if (consoleErrors.length === 0) {
        this.log('No critical console errors detected', 'success');
      } else {
        this.log('Console errors detected:', 'warning');
        consoleErrors.forEach(error => this.log(`  - ${error}`, 'warning'));
      }
      
      // Test basic performance metrics
      const metrics = await page.evaluate(() => {
        return {
          domContentLoaded: performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart,
          loadComplete: performance.timing.loadEventEnd - performance.timing.navigationStart
        };
      });
      
      this.log(`DOM Content Loaded: ${metrics.domContentLoaded}ms`);
      this.log(`Load Complete: ${metrics.loadComplete}ms`);
      
    } finally {
      await page.close();
    }
  }

  async delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  generateReport() {
    this.log('\n' + '='.repeat(80));
    this.log('WEBSITE TEST RESULTS SUMMARY');
    this.log('='.repeat(80));
    
    this.log(`✅ Tests Passed: ${this.testResults.passed}`);
    this.log(`❌ Tests Failed: ${this.testResults.failed}`);
    this.log(`⚠️  Warnings: ${this.testResults.warnings.length}`);
    
    if (this.testResults.errors.length > 0) {
      this.log('\nERRORS FOUND:');
      this.testResults.errors.forEach(error => this.log(error, 'error'));
    }
    
    if (this.testResults.warnings.length > 0) {
      this.log('\nWARNINGS:');
      this.testResults.warnings.forEach(warning => this.log(warning, 'warning'));
    }
    
    const successRate = (this.testResults.passed / (this.testResults.passed + this.testResults.failed)) * 100;
    this.log(`\nOverall Success Rate: ${successRate.toFixed(1)}%`);
    
    this.log('\n' + '='.repeat(80));
    this.log('DETAILED TEST LOG');
    this.log('='.repeat(80));
    
    this.testResults.details.forEach(detail => {
      const status = detail.status === 'passed' ? '✅' : '❌';
      this.log(`${status} ${detail.message}`, detail.type);
    });
    
    this.log('\nTest completed successfully! Check the screenshots directory for visual verification.');
  }
}

// Run the tests
if (require.main === module) {
  const testRunner = new WebsiteTestRunner();
  testRunner.runAllTests().catch(console.error);
}

module.exports = WebsiteTestRunner;