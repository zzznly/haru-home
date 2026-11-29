# 빌드
FROM eclipse-temurin:21-jdk AS build
WORKDIR /workspace
COPY gradlew settings.gradle.kts build.gradle.kts ./
COPY gradle gradle
RUN ./gradlew --no-daemon dependencies > /dev/null
COPY src src
ARG GIT_SHA=local
ENV GIT_SHA=${GIT_SHA}
RUN ./gradlew --no-daemon bootJar -x test \
 && cp build/libs/*-SNAPSHOT.jar app.jar

# 실행
FROM eclipse-temurin:21-jre
WORKDIR /app
RUN useradd --system --no-create-home haruhome
USER haruhome
COPY --from=build /workspace/app.jar app.jar
EXPOSE 8080
# 2GB 인스턴스에서 Postgres 와 함께 돌므로 힙을 제한한다. 운영 compose 의 JAVA_OPTS 로 덮어쓴다.
ENV JAVA_OPTS="-Xmx512m" SERVER_PORT=8080
ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -jar app.jar"]
