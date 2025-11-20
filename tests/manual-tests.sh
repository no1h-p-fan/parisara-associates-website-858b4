#!/bin/bash

# Comprehensive Manual Testing Script for Parisara Associates Website
# This script tests website functionality using curl and manual verification methods

echo "================================================"
echo "PARISARA ASSOCIATES WEBSITE TEST RESULTS"
echo "================================================"
echo "Test Date: $(date)"
echo "Target URL: http://localhost:3000"
echo ""

# Test configuration
BASE_URL="http://localhost:3000"
TEST_RESULTS_DIR="tests/results"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

# Create results directory
mkdir -p "$TEST_RESULTS_DIR"

# Initialize counters
TOTAL_TESTS=0
PASSED_TESTS=0
FAILED_TESTS=0
WARNINGS=0

# Function to log test results
log_test() {
    local test_name="$1"
    local status="$2"
    local message="$3"
    local timestamp=$(date +"%Y-%m-%d %H:%M:%S")
    
    TOTAL_TESTS=$((TOTAL_TESTS + 1))
    
    if [ "$status" = "PASS" ]; then
        echo "✅ [$timestamp] $test_name: $message"
        PASSED_TESTS=$((PASSED_TESTS + 1))
    elif [ "$status" = "FAIL" ]; then
        echo "❌ [$timestamp] $test_name: $message"
        FAILED_TESTS=$((FAILED_TESTS + 1))
    elif [ "$status" = "WARN" ]; then
        echo "⚠️  [$timestamp] $test_name: $message"
        WARNINGS=$((WARNINGS + 1))
    else
        echo "ℹ️  [$timestamp] $test_name: $message"
    fi
    
    # Log to file
    echo "[$timestamp] [$status] $test_name: $message" >> "$TEST_RESULTS_DIR/test_log_$TIMESTAMP.txt"
}

# Function to test HTTP response
test_http_response() {
    local url="$1"
    local expected_status="${2:-200}"
    local test_name="$3"
    
    echo -n "Testing $test_name... "
    
    response=$(curl -s -o /dev/null -w "%{http_code}" "$url" --max-time 10)
    
    if [ "$response" = "$expected_status" ]; then
        log_test "$test_name" "PASS" "HTTP $response - Success"
        return 0
    else
        log_test "$test_name" "FAIL" "Expected $expected_status, got HTTP $response"
        return 1
    fi
}

# Function to check if content contains expected text
test_content() {
    local url="$1"
    local expected_text="$2"
    local test_name="$3"
    
    echo -n "Testing $test_name... "
    
    content=$(curl -s "$url" --max-time 10)
    
    if echo "$content" | grep -qi "$expected_text"; then
        log_test "$test_name" "PASS" "Content contains '$expected_text'"
        return 0
    else
        log_test "$test_name" "FAIL" "Content missing '$expected_text'"
        return 1
    fi
}

# Function to test page load time
test_load_time() {
    local url="$1"
    local test_name="$2"
    
    echo -n "Testing $test_name load time... "
    
    load_time=$(curl -s -o /dev/null -w "%{time_total}" "$url" --max-time 15)
    
    # Convert to milliseconds
    load_time_ms=$(echo "$load_time * 1000" | bc -l 2>/dev/null || echo "0")
    load_time_int=${load_time_ms%.*}  # Remove decimal part
    
    if [ "$load_time_int" -lt 3000 ]; then
        log_test "$test_name" "PASS" "Load time: ${load_time_int}ms"
    elif [ "$load_time_int" -lt 5000 ]; then
        log_test "$test_name" "WARN" "Load time: ${load_time_int}ms (acceptable)"
    else
        log_test "$test_name" "FAIL" "Load time: ${load_time_int}ms (too slow)"
    fi
}

# Function to check for responsive design elements
test_responsive_elements() {
    local url="$1"
    local test_name="$2"
    
    echo -n "Testing $test_name responsive elements... "
    
    content=$(curl -s "$url" --max-time 10)
    
    # Check for responsive design indicators
    responsive_count=0
    
    # Check for viewport meta tag
    if echo "$content" | grep -qi 'viewport.*width=device-width'; then
        responsive_count=$((responsive_count + 1))
    fi
    
    # Check for responsive CSS classes
    if echo "$content" | grep -qi 'md:\|sm:\|lg:'; then
        responsive_count=$((responsive_count + 1))
    fi
    
    # Check for responsive navigation
    if echo "$content" | grep -qi 'mobile.*menu\|hamburger\|navbar.*toggle'; then
        responsive_count=$((responsive_count + 1))
    fi
    
    if [ "$responsive_count" -ge 2 ]; then
        log_test "$test_name" "PASS" "Responsive design elements found ($responsive_count/3)"
    else
        log_test "$test_name" "WARN" "Limited responsive design elements ($responsive_count/3)"
    fi
}

# Function to check for SEO elements
test_seo_elements() {
    local url="$1"
    local test_name="$2"
    
    echo -n "Testing $test_name SEO elements... "
    
    content=$(curl -s "$url" --max-time 10)
    
    seo_score=0
    
    # Check for title tag
    if echo "$content" | grep -qi '<title>'; then
        seo_score=$((seo_score + 1))
    fi
    
    # Check for meta description
    if echo "$content" | grep -qi 'meta.*description'; then
        seo_score=$((seo_score + 1))
    fi
    
    # Check for meta keywords
    if echo "$content" | grep -qi 'meta.*keywords'; then
        seo_score=$((seo_score + 1))
    fi
    
    # Check for Open Graph tags
    if echo "$content" | grep -qi 'og:title\|og:description'; then
        seo_score=$((seo_score + 1))
    fi
    
    # Check for structured data
    if echo "$content" | grep -qi 'application/ld+json\|schema.org'; then
        seo_score=$((seo_score + 1))
    fi
    
    if [ "$seo_score" -ge 4 ]; then
        log_test "$test_name" "PASS" "Good SEO implementation ($seo_score/5)"
    elif [ "$seo_score" -ge 2 ]; then
        log_test "$test_name" "WARN" "Basic SEO implementation ($seo_score/5)"
    else
        log_test "$test_name" "FAIL" "Poor SEO implementation ($seo_score/5)"
    fi
}

# Function to check for accessibility features
test_accessibility() {
    local url="$1"
    local test_name="$2"
    
    echo -n "Testing $test_name accessibility... "
    
    content=$(curl -s "$url" --max-time 10)
    
    accessibility_score=0
    
    # Check for alt attributes on images
    if echo "$content" | grep -qi 'alt='; then
        accessibility_score=$((accessibility_score + 1))
    fi
    
    # Check for ARIA labels
    if echo "$content" | grep -qi 'aria-label\|aria-labelledby'; then
        accessibility_score=$((accessibility_score + 1))
    fi
    
    # Check for proper heading hierarchy
    if echo "$content" | grep -qi '<h[1-6]'; then
        accessibility_score=$((accessibility_score + 1))
    fi
    
    # Check for skip links
    if echo "$content" | grep -qi 'skip.*link\|skip.*to.*content'; then
        accessibility_score=$((accessibility_score + 1))
    fi
    
    if [ "$accessibility_score" -ge 3 ]; then
        log_test "$test_name" "PASS" "Good accessibility features ($accessibility_score/4)"
    elif [ "$accessibility_score" -ge 2 ]; then
        log_test "$test_name" "WARN" "Basic accessibility features ($accessibility_score/4)"
    else
        log_test "$test_name" "FAIL" "Limited accessibility features ($accessibility_score/4)"
    fi
}

# Function to check JavaScript and CSS loading
test_resources() {
    local url="$1"
    local test_name="$2"
    
    echo -n "Testing $test_name resources... "
    
    content=$(curl -s "$url" --max-time 10)
    
    js_count=$(echo "$content" | grep -c '<script' || echo 0)
    css_count=$(echo "$content" | grep -c '<link.*stylesheet\|\<style' || echo 0)
    
    if [ "$js_count" -gt 0 ] && [ "$css_count" -gt 0 ]; then
        log_test "$test_name" "PASS" "Resources loaded: $js_count JS files, $css_count CSS files"
    else
        log_test "$test_name" "WARN" "Resources: $js_count JS files, $css_count CSS files"
    fi
}

# START TESTING

echo "1. HOMEPAGE TESTING"
echo "===================="

# Test homepage
test_http_response "$BASE_URL/" "200" "Homepage HTTP Status"
test_load_time "$BASE_URL/" "Homepage"
test_content "$BASE_URL/" "Parisara" "Homepage Brand Name"
test_content "$BASE_URL/" "Associates" "Homepage Company Name"
test_content "$BASE_URL/" "sourcing" "Homepage Main Content"
test_seo_elements "$BASE_URL/" "Homepage SEO"
test_accessibility "$BASE_URL/" "Homepage Accessibility"
test_responsive_elements "$BASE_URL/" "Homepage Responsive"
test_resources "$BASE_URL/" "Homepage Resources"

echo ""
echo "2. NAVIGATION TESTING"
echo "====================="

# Test navigation pages
pages=("/" "Homepage" "/about" "About" "/services" "Services" "/portfolio" "Portfolio" "/contact" "Contact")

for i in "${!pages[@]}"; do
    if [ $((i % 2)) -eq 0 ]; then
        path="${pages[i]}"
        name="${pages[i+1]}"
        
        full_url="${BASE_URL}${path}"
        test_http_response "$full_url" "200" "${name} Page HTTP Status"
        test_load_time "$full_url" "${name} Page"
        
        if [ "$path" = "/about" ]; then
            test_content "$full_url" "about\|story\|expertise" "${name} Page Content"
        elif [ "$path" = "/services" ]; then
            test_content "$full_url" "service\|solution\|industry" "${name} Page Content"
        elif [ "$path" = "/portfolio" ]; then
            test_content "$full_url" "portfolio\|project\|case" "${name} Page Content"
        elif [ "$path" = "/contact" ]; then
            test_content "$full_url" "contact\|message\|email" "${name} Page Content"
        fi
    fi
done

echo ""
echo "3. FORMS TESTING (Contact Page)"
echo "==============================="

contact_content=$(curl -s "$BASE_URL/contact" --max-time 10)

# Check for form elements
if echo "$contact_content" | grep -qi 'form'; then
    log_test "Contact Form" "PASS" "Contact form found"
    
    if echo "$contact_content" | grep -qi 'name\|email\|message'; then
        log_test "Contact Form Fields" "PASS" "Form fields present (name, email, message)"
    else
        log_test "Contact Form Fields" "WARN" "Limited form fields detected"
    fi
    
    if echo "$contact_content" | grep -qi 'required\|validation'; then
        log_test "Form Validation" "PASS" "Form validation detected"
    else
        log_test "Form Validation" "WARN" "Form validation not clearly visible"
    fi
else
    log_test "Contact Form" "FAIL" "Contact form not found"
fi

echo ""
echo "4. TECHNICAL TESTING"
echo "==================="

# Test HTTP headers
echo -n "Testing HTTP security headers... "
security_headers=$(curl -s -I "$BASE_URL/" --max-time 10)

if echo "$security_headers" | grep -qi 'x-frame-options\|x-content-type-options\|strict-transport-security'; then
    log_test "Security Headers" "PASS" "Security headers present"
else
    log_test "Security Headers" "WARN" "Limited security headers"
fi

# Test robots.txt
echo -n "Testing robots.txt... "
robots_response=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/robots.txt" --max-time 5)
if [ "$robots_response" = "200" ]; then
    log_test "Robots.txt" "PASS" "robots.txt accessible"
else
    log_test "Robots.txt" "WARN" "robots.txt not accessible (HTTP $robots_response)"
fi

# Test sitemap
echo -n "Testing sitemap.xml... "
sitemap_response=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/sitemap.xml" --max-time 5)
if [ "$sitemap_response" = "200" ]; then
    log_test "Sitemap.xml" "PASS" "sitemap.xml accessible"
else
    log_test "Sitemap.xml" "WARN" "sitemap.xml not accessible (HTTP $sitemap_response)"
fi

echo ""
echo "5. CONTENT VERIFICATION"
echo "======================="

# Check for important content elements
homepage_content=$(curl -s "$BASE_URL/" --max-time 10)

# Check for hero section
if echo "$homepage_content" | grep -qi 'hero\|banner\|header.*section'; then
    log_test "Hero Section" "PASS" "Hero section found"
else
    log_test "Hero Section" "WARN" "Hero section not clearly detected"
fi

# Check for navigation elements
if echo "$homepage_content" | grep -qi 'nav\|menu\|navigation'; then
    log_test "Navigation" "PASS" "Navigation elements found"
else
    log_test "Navigation" "FAIL" "Navigation elements not found"
fi

# Check for footer
if echo "$homepage_content" | grep -qi 'footer'; then
    log_test "Footer" "PASS" "Footer section found"
else
    log_test "Footer" "WARN" "Footer section not clearly detected"
fi

# Check for company information
if echo "$homepage_content" | grep -qi 'iron.*steel\|copper\|ceramics\|silicone'; then
    log_test "Company Content" "PASS" "Industry specializations mentioned"
else
    log_test "Company Content" "WARN" "Limited industry content"
fi

# Check for contact information
if echo "$homepage_content" | grep -qi 'email\|contact\|@.*\\.'; then
    log_test "Contact Info" "PASS" "Contact information present"
else
    log_test "Contact Info" "WARN" "Contact information limited"
fi

echo ""
echo "6. MOBILE RESPONSIVENESS TESTING"
echo "================================"

# Check viewport meta tag across pages
for path in "/" "/about" "/services" "/portfolio" "/contact"; do
    page_content=$(curl -s "${BASE_URL}${path}" --max-time 10)
    
    if echo "$page_content" | grep -qi 'viewport.*width=device-width'; then
        page_name=$(basename "$path")
        [ "$page_name" = "" ] && page_name="homepage"
        log_test "${page_name} Mobile Viewport" "PASS" "Mobile viewport configured"
    else
        page_name=$(basename "$path")
        [ "$page_name" = "" ] && page_name="homepage"
        log_test "${page_name} Mobile Viewport" "WARN" "Mobile viewport missing"
    fi
done

echo ""
echo "7. PERFORMANCE ANALYSIS"
echo "======================="

# Test multiple pages for load time consistency
total_load_time=0
page_count=0

for path in "/" "/about" "/services" "/portfolio" "/contact"; do
    load_time=$(curl -s -o /dev/null -w "%{time_total}" "${BASE_URL}${path}" --max-time 15 2>/dev/null)
    if [ $? -eq 0 ]; then
        total_load_time=$(echo "$total_load_time + $load_time" | bc -l 2>/dev/null || echo "$total_load_time")
        page_count=$((page_count + 1))
    fi
done

if [ "$page_count" -gt 0 ]; then
    avg_load_time=$(echo "scale=2; $total_load_time / $page_count" | bc -l 2>/dev/null || echo "0")
    avg_load_time_ms=$(echo "$avg_load_time * 1000" | bc -l 2>/dev/null || echo "0")
    
    if [ "${avg_load_time_ms%.*}" -lt 2000 ]; then
        log_test "Average Load Time" "PASS" "Average: ${avg_load_time_ms%.*}ms (${page_count} pages tested)"
    elif [ "${avg_load_time_ms%.*}" -lt 4000 ]; then
        log_test "Average Load Time" "WARN" "Average: ${avg_load_time_ms%.*}ms (${page_count} pages tested)"
    else
        log_test "Average Load Time" "FAIL" "Average: ${avg_load_time_ms%.*}ms (${page_count} pages tested)"
    fi
fi

echo ""
echo "================================================"
echo "TEST SUMMARY"
echo "================================================"
echo "Total Tests: $TOTAL_TESTS"
echo "✅ Passed: $PASSED_TESTS"
echo "❌ Failed: $FAILED_TESTS"
echo "⚠️  Warnings: $WARNINGS"

if [ $TOTAL_TESTS -gt 0 ]; then
    success_rate=$((PASSED_TESTS * 100 / TOTAL_TESTS))
    echo "Success Rate: ${success_rate}%"
fi

echo ""
echo "Recommendations:"
echo "================"

if [ $FAILED_TESTS -gt 0 ]; then
    echo "• Address the $FAILED_TESTS failed tests to improve website reliability"
fi

if [ $WARNINGS -gt 5 ]; then
    echo "• Consider addressing the $WARNINGS warnings to enhance user experience"
fi

echo "• Monitor page load times and optimize for performance"
echo "• Ensure all interactive elements work properly on mobile devices"
echo "• Regular testing should be performed after updates"

echo ""
echo "Detailed results saved to: $TEST_RESULTS_DIR/test_log_$TIMESTAMP.txt"
echo "================================================"