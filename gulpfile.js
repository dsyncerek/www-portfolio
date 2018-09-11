const gulp = require('gulp');
const sourcemaps = require('gulp-sourcemaps');
const clean = require('gulp-clean');
const rename = require('gulp-rename');
const plumber = require('gulp-plumber');
const image = require('gulp-image');
const autoprefixer = require('autoprefixer');
const sass = require('@csstools/postcss-sass');
const postcss = require('gulp-postcss');
const cssnano = require('cssnano');
const webpack = require('webpack-stream');
const svgstore = require('gulp-svgstore');
const browserSync = require('browser-sync').create();

const dirs = {
    base: `.`,
    source: `./source`,
    public: `./public`,
    build: `./assets`,
};

const files = {
    html: {
        source: `${dirs.base}/*.html`,
    },
    images: {
        source: `${dirs.public}/images/**/*`,
        destination: `${dirs.build}/images/`,
    },
    svg: {
        source: `${dirs.public}/svg/**/*`,
        destination: `${dirs.build}/images/`,
    },
    styles: {
        source: `${dirs.source}/styles/styles.scss`,
        watch: `${dirs.source}/styles/**/*`,
        destination: `${dirs.build}/styles/`,
    },
    scripts: {
        source: `${dirs.source}/scripts/index.js`,
        watch: `${dirs.source}/scripts/**/*`,
        destination: `${dirs.build}/scripts/`,
    },
    copy: {
        source: [`${dirs.public}/**/*`, `!${dirs.public}/images/*`, `!${dirs.public}/svg/*`],
        destination: `${dirs.build}/`,
    }
};

const showError = err => console.log(err);

const webpackConfig = {
    output: {filename: 'bundle.js'},
    devtool: 'source-map',
    mode: 'production',
    stats: 'errors-only',
    module: {
        rules: [{
            test: /\.js$/, exclude: /node_modules/,
            use: {
                loader: 'babel-loader',
                options: {presets: ['@babel/preset-env']}
            }
        }, {
            test: /\.css$/,
            use: ['style-loader', 'css-loader']
        }]
    }
};

const autoprefixerConfig = {
    browsers: ['last 2 versions']
};

const browsersyncConfig = {
    logLevel: 'silent',
    notify: false,
    server: {
        baseDir: dirs.base
    }
};

gulp.task('clean', () =>
    gulp.src(dirs.build, {read: false, allowEmpty: true})
        .pipe(clean()));

gulp.task('scripts', () =>
    gulp.src(files.scripts.source)
        .pipe(plumber({errorHandler: showError}))
        .pipe(webpack(webpackConfig))
        .pipe(gulp.dest(files.scripts.destination))
        .pipe(browserSync.stream()));

gulp.task('styles', () =>
    gulp.src(files.styles.source)
        .pipe(plumber({errorHandler: showError}))
        .pipe(sourcemaps.init())
        .pipe(postcss([sass(), autoprefixer(autoprefixerConfig), cssnano()]))
        .pipe(rename('bundle.css'))
        .pipe(sourcemaps.write('.'))
        .pipe(gulp.dest(files.styles.destination))
        .pipe(browserSync.stream()));

gulp.task('images', () =>
    gulp.src(files.images.source)
        .pipe(image({quiet: true}))
        .pipe(gulp.dest(files.images.destination))
        .pipe(browserSync.stream()));

gulp.task('svg', () =>
    gulp.src(files.svg.source)
        .pipe(image({quiet: true}))
        .pipe(svgstore())
        .pipe(gulp.dest(files.svg.destination))
        .pipe(browserSync.stream()));

gulp.task('html', () =>
    gulp.src(files.html.source)
        .pipe(browserSync.stream()));

gulp.task('copy', () =>
    gulp.src(files.copy.source)
        .pipe(gulp.dest(files.copy.destination))
        .pipe(browserSync.stream()));

gulp.task('watch', done => {
    gulp.watch(files.scripts.watch || files.scripts.source, gulp.series('scripts'));
    gulp.watch(files.styles.watch || files.styles.source, gulp.series('styles'));
    gulp.watch(files.images.watch || files.images.source, gulp.series('images'));
    gulp.watch(files.svg.watch || files.svg.source, gulp.series('svg'));
    gulp.watch(files.html.watch || files.html.source, gulp.series('html'));
    gulp.watch(files.copy.watch || files.copy.source, gulp.series('copy'));
    done();
});

gulp.task('browsersync', done => {
    browserSync.init(browsersyncConfig, done);
});

gulp.task('build', gulp.series('clean', gulp.parallel('html', 'scripts', 'styles', 'images', 'svg', 'copy')));
gulp.task('default', gulp.series('build', gulp.parallel('watch', 'browsersync')));