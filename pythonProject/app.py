"""
Whitehorse Analytics Website - Flask Application
Simple Flask server to serve the static website locally
"""

from flask import Flask, render_template, send_from_directory
import os

app = Flask(__name__,
            static_folder='.',
            template_folder='.')

# Set static file paths
app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 0  # Disable caching during development

@app.route('/')
@app.route('/index.html')
@app.route('/home')
def index():
    """Serve the home page"""
    return send_from_directory('.', 'index.html')

@app.route('/about')
@app.route('/about.html')
def about():
    """Serve the about page"""
    return send_from_directory('.', 'about.html')

@app.route('/contact')
@app.route('/contact.html')
def contact():
    """Serve the contact page"""
    return send_from_directory('.', 'contact.html')

# Handle anchor links - redirect to index with fragment
@app.route('/#projects')
def projects():
    """Redirect to home page with projects section"""
    return send_from_directory('.', 'index.html')

@app.route('/css/<path:filename>')
def css_files(filename):
    """Serve CSS files"""
    return send_from_directory('css', filename)

@app.route('/js/<path:filename>')
def js_files(filename):
    """Serve JavaScript files"""
    return send_from_directory('js', filename)

@app.route('/images/<path:filename>')
def image_files(filename):
    """Serve image files"""
    return send_from_directory('images', filename)

@app.errorhandler(404)
def not_found(e):
    """Handle 404 errors"""
    return "Page not found", 404

if __name__ == '__main__':
    print("\n" + "="*50)
    print("Whitehorse Analytics Website Server")
    print("="*50)
    print("\nServer starting...")
    print("Visit: http://localhost:9999")
    print("Press CTRL+C to stop the server\n")

    app.run(
        host='0.0.0.0',
        port=9999,
        debug=True
    )
