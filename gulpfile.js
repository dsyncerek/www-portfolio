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
    others: [base.source + 'fonts/**/*', base.source + 'views/**/*', base.source + 'fonts/**/*', base.source + 'libs/**/*'],
};

gulp.task('serve', ['scripts', 'styles', 'images', 'copy'], () => {
    browserSync.init({server: {baseDir: base.source}});
    gulp.watch(files.scripts.watch || files.scripts.source, ['scripts']);
    gulp.watch(files.styles.watch || files.styles.source, ['styles']);
    gulp.watch(files.images.watch || files.images.source, ['images']);
    gulp.watch(files.others, ['copy']);
    gulp.watch(base.source + '*.html', () => {
        gulp.src(base.source + '*.html')
            .pipe(browserSync.stream());
    });
});

gulp.task('scripts', () => {
    gulp.src(files.scripts.source)
        .pipe(concat('main.js'))
        .pipe(babel({presets: ['env']}))
        .pipe(uglify())
        .pipe(gulp.dest(files.scripts.destination))
        .pipe(browserSync.stream());
});

gulp.task('styles', () => {
    gulp.src(files.styles.source)
        .pipe(sass())
        .pipe(autoprefixer({browsers: ['last 2 versions']}))
        .pipe(combinemq({beautify: false}))
		.pipe(cleanCSS({compatibility: 'ie8'}))
        .pipe(gulp.dest(files.styles.destination))
        .pipe(browserSync.stream());
});

gulp.task('images', () => {
    gulp.src(files.images.source)
        .pipe(image())
        .pipe(gulp.dest(files.images.destination))
        .pipe(browserSync.stream());
});

gulp.task('copy', () => {
    gulp.src(files.others, {base: base.source})
        .pipe(gulp.dest(base.destination))
        .pipe(browserSync.stream());
});

gulp.task('default', ['serve']);
gulp.task('build', ['scripts', 'styles', 'images', 'copy']);