const gulp = require('gulp');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const babel = require('gulp-babel');
const sass = require('gulp-sass');
const cleanCSS = require('gulp-clean-css');
const autoprefixer = require('gulp-autoprefixer');
const combinemq = require('gulp-combine-mq');
const image = require('gulp-image');
const browserSync = require('browser-sync').create();

const base = {
    source: './',
    destination: 'assets/',
};

const files = {
    styles: {
        source: base.source + 'styles/styles.scss',
        watch: 'styles/**/*',
        destination: base.destination + 'styles/',
    },
    scripts: {
        source: base.source + 'scripts/**/*',
        destination: base.destination + 'scripts/',
    },
    images: {
        source: base.source + 'images/**/*',
        destination: base.destination + 'images/',
    },
    copy: base.source + 'vendor/**/*',
    html: base.source + '*.html',
};

gulp.task('browsersync', () => {
    browserSync.init({server: {baseDir: base.source}});
});

gulp.task('watch', () => {
    gulp.watch(files.scripts.watch || files.scripts.source, ['scripts']);
    gulp.watch(files.styles.watch || files.styles.source, ['styles']);
    gulp.watch(files.images.watch || files.images.source, ['images']);
    gulp.watch(files.copy, ['copy']);
    gulp.watch(files.html, browserSync.reload);
});

gulp.task('scripts', () => {
    console.log('scripts');
    gulp.src(files.scripts.source)
        .pipe(concat('main.js'))
        .pipe(babel({presets: ['env']}))
        .pipe(uglify())
        .pipe(gulp.dest(files.scripts.destination))
        .pipe(browserSync.stream());
});

gulp.task('styles', () => {
    console.log('styles');
    gulp.src(files.styles.source)
        .pipe(sass())
        .pipe(autoprefixer({browsers: ['last 2 versions']}))
        .pipe(combinemq({beautify: false}))
        .pipe(cleanCSS({compatibility: 'ie8'}))
        .pipe(gulp.dest(files.styles.destination))
        .pipe(browserSync.stream());
});

gulp.task('images', () => {
    console.log('images');
    gulp.src(files.images.source)
        .pipe(image())
        .pipe(gulp.dest(files.images.destination))
        .pipe(browserSync.stream());
});

gulp.task('copy', () => {
    console.log('copy');
    gulp.src(files.copy, {base: base.source})
        .pipe(gulp.dest(base.destination))
        .pipe(browserSync.stream());
});

gulp.task('default', ['build', 'browsersync', 'watch']);
gulp.task('build', ['scripts', 'styles', 'images', 'copy']);