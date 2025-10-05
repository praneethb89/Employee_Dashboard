package com.employeedashboard.config;

import com.fasterxml.jackson.datatype.hibernate5.jakarta.Hibernate5JakartaModule;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class JacksonConfig {

    /**
     * This bean configures the Jackson JSON processor to correctly handle
     * Hibernate's special "proxy" objects. This prevents the ByteBuddyInterceptor
     * error during the serialization of database entities that have lazy-loaded relationships.
     *
     * @return A configured Hibernate5JakartaModule.
     */
    @Bean
    public Hibernate5JakartaModule hibernate5JakartaModule() {
        return new Hibernate5JakartaModule();
    }
}
